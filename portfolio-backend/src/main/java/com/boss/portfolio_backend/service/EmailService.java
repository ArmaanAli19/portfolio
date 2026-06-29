package com.boss.portfolio_backend.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendWelcomeEmail(
            String to,
            String name
    ) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject(
                "Welcome to My Portfolio!"
        );

        message.setText(
                "Hello " + name + ",\n\n"
                        + "Thank you for creating an account on my portfolio.\n\n"
                        + "Your account has been created successfully.\n\n"
                        + "Enjoy exploring the website!\n\n"
                        + "- Portfolio Team"
        );

        mailSender.send(message);
    }

    public void sendLoginEmail(
            String to,
            String name
    ) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject(
                "New Login Detected"
        );

        message.setText(
                "Hello " + name + ",\n\n"
                        + "We noticed a successful login to your portfolio account.\n\n"
                        + "If this wasn't you, please change your password immediately.\n\n"
                        + "- Portfolio Team"
        );

        mailSender.send(message);
    }
}