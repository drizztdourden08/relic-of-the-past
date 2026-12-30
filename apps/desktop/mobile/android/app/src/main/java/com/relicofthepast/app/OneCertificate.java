package com.relicofthepast.app;

import android.annotation.SuppressLint;

import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;

import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLSocketFactory;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;

// Takes the one certificate whose SHA-256 it was given, inside its dates, and no other.
@SuppressLint("CustomX509TrustManager")
final class OneCertificate implements X509TrustManager {
    static final class WrongCertificate extends CertificateException { }

    static final class OutOfDate extends CertificateException { }

    private final String fingerprint;

    OneCertificate(String fingerprint) {
        this.fingerprint = fingerprint;
    }

    static String fingerprintOf(X509Certificate certificate) throws CertificateException {
        try {
            final StringBuilder hex = new StringBuilder();
            for (byte part : MessageDigest.getInstance("SHA-256").digest(certificate.getEncoded())) {
                hex.append(Character.forDigit((part >> 4) & 15, 16)).append(Character.forDigit(part & 15, 16));
            }
            return hex.toString();
        } catch (GeneralSecurityException error) {
            throw new CertificateException(error);
        }
    }

    static SSLSocketFactory socketsFor(TrustManager manager) throws GeneralSecurityException {
        final SSLContext context = SSLContext.getInstance("TLS");
        context.init(null, new TrustManager[] { manager }, new SecureRandom());
        return context.getSocketFactory();
    }

    @Override
    public void checkServerTrusted(X509Certificate[] chain, String authType) throws CertificateException {
        if (chain == null || chain.length == 0 || !fingerprintOf(chain[0]).equals(fingerprint)) throw new WrongCertificate();
        try {
            chain[0].checkValidity();
        } catch (CertificateException error) {
            throw new OutOfDate();
        }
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
