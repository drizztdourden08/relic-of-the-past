package com.relicofthepast.app;

import android.annotation.SuppressLint;

import com.getcapacitor.JSObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;

import javax.net.ssl.SSLSocket;
import javax.net.ssl.X509TrustManager;

// Reads the certificate of a host and its public answer. Nothing is trusted yet, so this is the one
// connection that takes any certificate, and all it ever sends is the fixed question below.
final class HomeQuestion {
    private static final String PATH = "/archipelia/home";
    private static final String HEAD_END = "\r\n\r\n";
    private static final int TIMEOUT_MS = 10000;
    private static final int MAX_BYTES = 32768;
    private static final int STATUS_AT = 9;
    private static final int STATUS_END = 12;

    @SuppressLint({"CustomX509TrustManager", "TrustAllX509TrustManager"})
    private static final class Witness implements X509TrustManager {
        private X509Certificate seen;

        @Override
        public void checkServerTrusted(X509Certificate[] chain, String authType) {
            seen = chain[0];
        }

        @Override
        public void checkClientTrusted(X509Certificate[] chain, String authType) throws CertificateException {
            throw new CertificateException("This app has no clients.");
        }

        @Override
        public X509Certificate[] getAcceptedIssuers() {
            return new X509Certificate[0];
        }
    }

    private HomeQuestion() { }

    static JSObject ask(String host, int port) {
        final Socket plain = new Socket();
        try {
            plain.connect(new InetSocketAddress(host, port), TIMEOUT_MS);
            plain.setSoTimeout(TIMEOUT_MS);
        } catch (IOException | IllegalArgumentException error) {
            shut(plain);
            return new JSObject().put("kind", "silent");
        }
        try {
            return answerOver(plain, host, port);
        } catch (IOException | GeneralSecurityException error) {
            return new JSObject().put("kind", "no-tls");
        } finally {
            shut(plain);
        }
    }

    private static JSObject answerOver(Socket plain, String host, int port) throws IOException, GeneralSecurityException {
        final Witness witness = new Witness();
        final SSLSocket socket = (SSLSocket) OneCertificate.socketsFor(witness).createSocket(plain, host, port, true);
        socket.startHandshake();
        final String fingerprint = OneCertificate.fingerprintOf(witness.seen);
        final String question = "GET " + PATH + " HTTP/1.1\r\nHost: " + host + ":" + port
            + "\r\nAccept: application/json\r\nConnection: close" + HEAD_END;
        socket.getOutputStream().write(question.getBytes(StandardCharsets.UTF_8));
        final String text = readAll(socket.getInputStream());
        final int head = text.indexOf(HEAD_END);
        return new JSObject()
            .put("kind", "answer")
            .put("fingerprint", fingerprint)
            .put("isInDate", isInDate(witness.seen))
            .put("status", statusOf(text))
            .put("body", head < 0 ? "" : text.substring(head + HEAD_END.length()));
    }

    private static boolean isInDate(X509Certificate certificate) {
        try {
            certificate.checkValidity();
            return true;
        } catch (CertificateException error) {
            return false;
        }
    }

    private static int statusOf(String text) {
        try {
            return text.startsWith("HTTP/1.1 ") ? Integer.parseInt(text.substring(STATUS_AT, STATUS_END)) : 0;
        } catch (NumberFormatException | IndexOutOfBoundsException error) {
            return 0;
        }
    }

    private static String readAll(InputStream input) {
        final ByteArrayOutputStream all = new ByteArrayOutputStream();
        final byte[] part = new byte[4096];
        try {
            for (int size = input.read(part); size >= 0 && all.size() + size <= MAX_BYTES; size = input.read(part)) all.write(part, 0, size);
        } catch (IOException error) {
            return new String(all.toByteArray(), StandardCharsets.UTF_8);
        }
        return new String(all.toByteArray(), StandardCharsets.UTF_8);
    }

    private static void shut(Socket socket) {
        try {
            socket.close();
        } catch (IOException ignored) {
            // The answer is read or lost by now.
        }
    }
}
