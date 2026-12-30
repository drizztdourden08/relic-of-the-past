package com.relicofthepast.app;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.getcapacitor.JSObject;

import java.util.function.Consumer;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import okhttp3.WebSocket;
import okhttp3.WebSocketListener;

final class HomeSocket extends WebSocketListener {
    private static final int NORMAL_CLOSE_CODE = 1000;
    private static final int BROKEN_CLOSE_CODE = 1006;

    private final String id;
    private final Consumer<JSObject> push;
    private WebSocket socket;
    private boolean opened;
    private boolean ended;

    HomeSocket(String id, Consumer<JSObject> push) {
        this.id = id;
        this.push = push;
    }

    synchronized void open(OkHttpClient client, Request request) {
        socket = client.newWebSocket(request, this);
    }

    synchronized void send(String text) {
        if (opened) socket.send(text);
    }

    synchronized void close() {
        if (opened) socket.close(NORMAL_CLOSE_CODE, null);
        else drop();
    }

    synchronized void drop() {
        socket.cancel();
    }

    @Override
    public synchronized void onOpen(@NonNull WebSocket webSocket, @NonNull Response response) {
        opened = true;
        push.accept(event("open"));
    }

    @Override
    public synchronized void onMessage(@NonNull WebSocket webSocket, @NonNull String text) {
        push.accept(event("message").put("text", text));
    }

    @Override
    public synchronized void onClosing(@NonNull WebSocket webSocket, int code, @NonNull String reason) {
        webSocket.close(NORMAL_CLOSE_CODE, null);
        end(code, "closed");
    }

    @Override
    public synchronized void onFailure(@NonNull WebSocket webSocket, @NonNull Throwable error, @Nullable Response response) {
        end(BROKEN_CLOSE_CODE, opened ? "closed" : reasonOf(error, response));
    }

    private static String reasonOf(Throwable error, @Nullable Response response) {
        if (response != null) return "refused";
        for (Throwable cause = error; cause != null; cause = cause.getCause()) {
            if (cause instanceof OneCertificate.WrongCertificate) return "certificate";
            if (cause instanceof OneCertificate.OutOfDate) return "date";
        }
        return error instanceof javax.net.ssl.SSLException ? "no-tls" : "silent";
    }

    private void end(int code, String reason) {
        if (ended) return;
        ended = true;
        push.accept(event("close").put("code", code).put("reason", reason));
    }

    private JSObject event(String kind) {
        return new JSObject().put("id", id).put("kind", kind);
    }
}
