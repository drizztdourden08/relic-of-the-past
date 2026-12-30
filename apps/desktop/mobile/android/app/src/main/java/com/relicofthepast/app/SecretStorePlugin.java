package com.relicofthepast.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.KeyStore;
import java.util.Arrays;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

// Small secrets, each encrypted with an AES key that stays in the Android Keystore. The files are
// useless on another phone, and in a backup.
@CapacitorPlugin(name = "SecretStore")
public class SecretStorePlugin extends Plugin {
    private static final String KEYSTORE = "AndroidKeyStore";
    private static final String KEY_ALIAS = "rotp-secret-store";
    private static final String CIPHER = "AES/GCM/NoPadding";
    private static final int NONCE_BYTES = 12;
    private static final int TAG_BITS = 128;

    @PluginMethod
    public void set(PluginCall call) {
        final String name = call.getString("name");
        final String value = call.getString("value");
        if (name == null || value == null) {
            call.reject("A secret needs a name and a value.");
            return;
        }
        try {
            final Cipher cipher = Cipher.getInstance(CIPHER);
            cipher.init(Cipher.ENCRYPT_MODE, storeKey());
            final byte[] nonce = cipher.getIV();
            final byte[] sealed = cipher.doFinal(value.getBytes(StandardCharsets.UTF_8));
            final byte[] whole = Arrays.copyOf(nonce, nonce.length + sealed.length);
            System.arraycopy(sealed, 0, whole, nonce.length, sealed.length);
            secrets().edit().putString(name, Base64.encodeToString(whole, Base64.NO_WRAP)).apply();
            call.resolve();
        } catch (GeneralSecurityException | java.io.IOException error) {
            call.reject("The secret could not be stored.");
        }
    }

    // `stored` tells a missing secret from one that this phone cannot read any more.
    @PluginMethod
    public void get(PluginCall call) {
        final String kept = secrets().getString(call.getString("name", ""), null);
        final JSObject answer = new JSObject();
        answer.put("stored", kept != null);
        final String value = kept == null ? null : opened(kept);
        // Without NULL the answer has no value at all, and the page waits for null.
        answer.put("value", value == null ? JSONObject.NULL : value);
        call.resolve(answer);
    }

    @PluginMethod
    public void remove(PluginCall call) {
        secrets().edit().remove(call.getString("name", "")).apply();
        call.resolve();
    }

    private String opened(String kept) {
        try {
            final byte[] whole = Base64.decode(kept, Base64.NO_WRAP);
            final Cipher cipher = Cipher.getInstance(CIPHER);
            cipher.init(Cipher.DECRYPT_MODE, storeKey(), new GCMParameterSpec(TAG_BITS, whole, 0, NONCE_BYTES));
            return new String(cipher.doFinal(whole, NONCE_BYTES, whole.length - NONCE_BYTES), StandardCharsets.UTF_8);
        } catch (GeneralSecurityException | java.io.IOException | IllegalArgumentException error) {
            return null;
        }
    }

    private SharedPreferences secrets() {
        return getContext().getSharedPreferences(KEY_ALIAS, Context.MODE_PRIVATE);
    }

    private static synchronized SecretKey storeKey() throws GeneralSecurityException, java.io.IOException {
        final KeyStore store = KeyStore.getInstance(KEYSTORE);
        store.load(null);
        final KeyStore.Entry entry = store.getEntry(KEY_ALIAS, null);
        if (entry instanceof KeyStore.SecretKeyEntry) return ((KeyStore.SecretKeyEntry) entry).getSecretKey();
        final KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, KEYSTORE);
        generator.init(new KeyGenParameterSpec.Builder(KEY_ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .setKeySize(256)
            .build());
        return generator.generateKey();
    }
}
