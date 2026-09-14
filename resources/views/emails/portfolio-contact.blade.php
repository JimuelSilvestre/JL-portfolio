<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Portfolio Message</title>
</head>
<body style="margin: 0; padding: 0; background: #f1f5f9; font-family: Arial, Helvetica, sans-serif; color: #0f172a;">
    <div style="max-width: 680px; margin: 40px auto; padding: 0 20px;">
        <div style="background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">

            <div style="padding: 28px 32px; background: #0f172a;">
                <div style="font-size: 13px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #60a5fa;">
                    Jimuel Portfolio
                </div>

                <h1 style="margin: 10px 0 0; font-size: 26px; color: #ffffff;">
                    New Contact Message
                </h1>
            </div>

            <div style="padding: 32px;">
                <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.7; color: #475569;">
                    Someone submitted a message through your portfolio website.
                </p>

                <div style="margin-bottom: 20px;">
                    <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">
                        Name
                    </div>
                    <div style="margin-top: 6px; font-size: 16px; color: #0f172a;">
                        {{ $name }}
                    </div>
                </div>

                <div style="margin-bottom: 20px;">
                    <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">
                        Email
                    </div>
                    <div style="margin-top: 6px; font-size: 16px;">
                        <a href="mailto:{{ $email }}" style="color: #2563eb; text-decoration: none;">
                            {{ $email }}
                        </a>
                    </div>
                </div>

                <div style="margin-bottom: 20px;">
                    <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">
                        Subject
                    </div>
                    <div style="margin-top: 6px; font-size: 16px; color: #0f172a;">
                        {{ $subjectLine }}
                    </div>
                </div>

                <div>
                    <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">
                        Message
                    </div>

                    <div style="margin-top: 10px; padding: 18px; background: #f8fafc; border-radius: 12px; font-size: 15px; line-height: 1.7; color: #334155; white-space: pre-line;">
                        {{ $messageBody }}
                    </div>
                </div>
            </div>

            <div style="padding: 20px 32px; border-top: 1px solid #e2e8f0; background: #f8fafc;">
                <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                    This message was sent from the contact form on your portfolio website.
                </p>
            </div>

        </div>
    </div>
</body>
</html>
