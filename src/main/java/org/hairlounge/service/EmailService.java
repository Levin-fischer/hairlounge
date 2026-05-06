package org.hairlounge.service;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.hairlounge.model.Booking;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${admin.email}")
    private String adminEmail;

    @Async
    public void sendBookingConfirmation(Booking booking) {
        try {
            send(booking.getEmail(),
                "Deine Buchung bei Hair Lounge – " + formatDate(booking),
                customerHtml(booking));
        } catch (Exception e) {
            log.error("Konnte Bestätigungs-E-Mail nicht senden an {}", booking.getEmail(), e);
        }
    }

    @Async
    public void sendAdminNotification(Booking booking) {
        try {
            send(adminEmail,
                "Neue Buchung – " + booking.getVorname() + " " + booking.getNachname() + " – " + formatDate(booking),
                adminHtml(booking));
        } catch (Exception e) {
            log.error("Konnte Admin-Benachrichtigung nicht senden", e);
        }
    }

    private void send(String to, String subject, String html) throws Exception {
        MimeMessage msg = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(msg, true, "UTF-8");
        helper.setFrom(adminEmail);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(html, true);
        mailSender.send(msg);
    }

    private String formatDate(Booking b) {
        return b.getDatum().format(DateTimeFormatter.ofPattern("dd.MM.yyyy", Locale.GERMAN));
    }

    private String customerHtml(Booking b) {
        String date = b.getDatum().format(DateTimeFormatter.ofPattern("EEEE, dd.MM.yyyy", Locale.GERMAN));
        String time = b.getUhrzeit().format(DateTimeFormatter.ofPattern("HH:mm"));
        return """
            <!DOCTYPE html>
            <html lang="de">
            <body style="margin:0;padding:0;background:#0a0a0a;font-family:Arial,sans-serif;">
            <div style="max-width:520px;margin:40px auto;padding:0 20px;">
              <h1 style="color:#C9A96E;font-size:26px;letter-spacing:4px;margin-bottom:4px;">HAIR LOUNGE</h1>
              <p style="color:#6b7280;font-size:12px;margin-top:0;">Bahnhofstrasse 1 · 8001 Zürich</p>
              <hr style="border:none;border-top:1px solid #252525;margin:24px 0;">
              <h2 style="color:#f5f5f5;font-size:18px;font-weight:600;margin-bottom:8px;">Buchungseingang bestätigt</h2>
              <p style="color:#9ca3af;font-size:14px;line-height:1.7;margin-bottom:24px;">
                Hoi %s, deine Buchungsanfrage ist bei uns eingegangen. Wir melden uns kurz zur Bestätigung.
              </p>
              <div style="background:#111111;border:1px solid #252525;border-radius:12px;padding:24px;margin-bottom:24px;">
                <table style="width:100%%;border-collapse:collapse;">
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;width:100px;">Service</td>
                      <td style="color:#f5f5f5;font-size:14px;font-weight:600;">%s</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">Datum</td>
                      <td style="color:#f5f5f5;font-size:14px;font-weight:600;">%s</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">Uhrzeit</td>
                      <td style="color:#C9A96E;font-size:14px;font-weight:600;">%s Uhr</td></tr>
                </table>
              </div>
              <p style="color:#6b7280;font-size:12px;line-height:1.6;">
                Fragen? Schreib uns: <a href="mailto:%s" style="color:#C9A96E;text-decoration:none;">%s</a>
              </p>
            </div>
            </body>
            </html>
            """.formatted(
                b.getVorname(),
                b.getService().getName(),
                date,
                time,
                adminEmail, adminEmail
            );
    }

    private String adminHtml(Booking b) {
        String date = b.getDatum().format(DateTimeFormatter.ofPattern("EEEE, dd.MM.yyyy", Locale.GERMAN));
        String time = b.getUhrzeit().format(DateTimeFormatter.ofPattern("HH:mm"));
        String note = b.getNachricht() != null && !b.getNachricht().isBlank() ? b.getNachricht() : "–";
        return """
            <!DOCTYPE html>
            <html lang="de">
            <body style="margin:0;padding:0;background:#0a0a0a;font-family:Arial,sans-serif;">
            <div style="max-width:520px;margin:40px auto;padding:0 20px;">
              <h1 style="color:#C9A96E;font-size:22px;letter-spacing:3px;margin-bottom:4px;">NEUE BUCHUNG</h1>
              <p style="color:#6b7280;font-size:12px;margin-top:0;">Hair Lounge · Buchungssystem</p>
              <hr style="border:none;border-top:1px solid #252525;margin:24px 0;">
              <div style="background:#111111;border:1px solid #252525;border-radius:12px;padding:24px;">
                <table style="width:100%%;border-collapse:collapse;">
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;width:110px;">Name</td>
                      <td style="color:#f5f5f5;font-size:14px;font-weight:600;">%s %s</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">Telefon</td>
                      <td style="color:#f5f5f5;font-size:14px;">%s</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">E-Mail</td>
                      <td style="color:#f5f5f5;font-size:14px;">%s</td></tr>
                  <tr><td colspan="2" style="padding:8px 0;"><hr style="border:none;border-top:1px solid #1a1a1a;"></td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">Service</td>
                      <td style="color:#C9A96E;font-size:14px;font-weight:600;">%s</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">Datum</td>
                      <td style="color:#f5f5f5;font-size:14px;font-weight:600;">%s</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;">Uhrzeit</td>
                      <td style="color:#C9A96E;font-size:14px;font-weight:600;">%s Uhr</td></tr>
                  <tr><td style="color:#6b7280;font-size:12px;padding:8px 0;vertical-align:top;">Nachricht</td>
                      <td style="color:#9ca3af;font-size:13px;padding:8px 0;">%s</td></tr>
                </table>
              </div>
            </div>
            </body>
            </html>
            """.formatted(
                b.getVorname(), b.getNachname(),
                b.getTelefon(),
                b.getEmail(),
                b.getService().getName(),
                date,
                time,
                note
            );
    }
}
