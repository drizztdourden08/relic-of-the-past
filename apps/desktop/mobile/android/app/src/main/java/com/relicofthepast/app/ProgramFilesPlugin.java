package com.relicofthepast.app;

import android.content.pm.ApplicationInfo;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

// The installed package is the program: Android keeps the APK file as it was downloaded, so its
// SHA-256 is the one of the file on the release page.
@CapacitorPlugin(name = "ProgramFiles")
public class ProgramFilesPlugin extends Plugin {
    private static final int READ_BYTES = 1 << 20;

    @PluginMethod
    public void read(PluginCall call) {
        // A thread of its own: the plugin thread serves every other call meanwhile.
        new Thread(() -> {
            try {
                call.resolve(readProgram());
            } catch (IOException | NoSuchAlgorithmException error) {
                call.reject(error.getMessage(), error);
            }
        }, "program-files").start();
    }

    private JSObject readProgram() throws IOException, NoSuchAlgorithmException {
        final ApplicationInfo info = getContext().getApplicationInfo();
        final JSArray files = new JSArray();
        files.put(hashed(info.sourceDir));
        if (info.splitSourceDirs != null) {
            for (String split : info.splitSourceDirs) files.put(hashed(split));
        }
        final JSObject program = new JSObject();
        program.put("files", files);
        program.put("isDebug", (info.flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        return program;
    }

    private static JSObject hashed(String path) throws IOException, NoSuchAlgorithmException {
        final MessageDigest digest = MessageDigest.getInstance("SHA-256");
        final byte[] buffer = new byte[READ_BYTES];
        try (InputStream in = new FileInputStream(path)) {
            for (int read = in.read(buffer); read > 0; read = in.read(buffer)) digest.update(buffer, 0, read);
        }
        final StringBuilder hex = new StringBuilder();
        for (byte part : digest.digest()) hex.append(String.format("%02x", part));
        final JSObject file = new JSObject();
        file.put("path", new File(path).getName());
        file.put("sha256", hex.toString());
        return file;
    }
}
