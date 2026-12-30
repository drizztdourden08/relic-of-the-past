package com.relicofthepast.app;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.security.GeneralSecurityException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

import javax.net.ssl.SSLPeerUnverifiedException;
import javax.net.ssl.SSLSession;

import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;

import okhttp3.HttpUrl;
import okhttp3.OkHttpClient;
import okhttp3.Request;

// Sockets to a host in the home network that made its certificate itself. Each socket gets a client
// of its own that takes this one certificate, so no other connection of the app is touched.
@CapacitorPlugin(name = "HomeSocket")
public class HomeSocketPlugin extends Plugin {
    private static final String EVENT = "socket";
    private static final long OPEN_TIMEOUT_SECONDS = 10;
    private static final int LAST_PORT = 65535;

    private final Map<String, HomeSocket> live = new ConcurrentHashMap<>();
    private final OkHttpClient base = new OkHttpClient.Builder().callTimeout(OPEN_TIMEOUT_SECONDS, TimeUnit.SECONDS)
        .followRedirects(false).followSslRedirects(false).build();

    @PluginMethod
    public void ask(PluginCall call) {
        final String host = call.getString("host");
        final int port = call.getInt("port", 0);
        if (host == null || port < 1 || port > LAST_PORT) {
            call.reject("A question needs a host and a port.");
            return;
        }
        base.dispatcher().executorService().execute(() -> call.resolve(HomeQuestion.ask(host, port)));
    }

    @PluginMethod
    public void open(PluginCall call) {
        final String id = call.getString("id");
        final String fingerprint = call.getString("fingerprint");
        if (id == null || fingerprint == null) {
            call.reject("A socket needs an id and a certificate.");
            return;
        }
        try {
            final HttpUrl url = new HttpUrl.Builder().scheme("https").host(call.getString("host", "")).port(call.getInt("port", 0))
                .encodedPath(call.getString("path", "/")).build();
            final HomeSocket socket = new HomeSocket(id, this::push);
            live.put(id, socket);
            socket.open(clientFor(fingerprint), new Request.Builder().url(url).build());
            call.resolve();
        } catch (IllegalArgumentException | GeneralSecurityException error) {
            live.remove(id);
            call.reject("The address is not valid.");
        }
    }

    @PluginMethod
    public void send(PluginCall call) {
        final HomeSocket socket = live.get(call.getString("id", ""));
        final String text = call.getString("text");
        if (socket != null && text != null) socket.send(text);
        call.resolve();
    }

    @PluginMethod
    public void close(PluginCall call) {
        final HomeSocket socket = live.get(call.getString("id", ""));
        if (socket != null) socket.close();
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        for (HomeSocket socket : live.values()) socket.drop();
        live.clear();
        base.dispatcher().executorService().shutdown();
    }

    private OkHttpClient clientFor(String fingerprint) throws GeneralSecurityException {
        final OneCertificate only = new OneCertificate(fingerprint);
        return base.newBuilder()
            .sslSocketFactory(OneCertificate.socketsFor(only), only)
            .hostnameVerifier((name, session) -> shows(session, fingerprint))
            .build();
    }

    private static boolean shows(SSLSession session, String fingerprint) {
        try {
            return OneCertificate.fingerprintOf((X509Certificate) session.getPeerCertificates()[0]).equals(fingerprint);
        } catch (SSLPeerUnverifiedException | CertificateException error) {
            return false;
        }
    }

    private void push(JSObject event) {
        if ("close".equals(event.getString("kind"))) live.remove(event.getString("id"));
        notifyListeners(EVENT, event);
    }
}
