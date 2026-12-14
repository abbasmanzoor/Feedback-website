
import * as React from "react";
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Heading,
  Text,
  Hr,
  Font,
} from "@react-email/components";

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({
  username,
  otp,
}: VerificationEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Verification Code</title>

        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Verdana"
          webFont={{
            url: "https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>

      <Preview>
        Your verification code is {otp}
      </Preview>

      <Body
        style={{
          backgroundColor: "#f4f7fb",
          fontFamily: "Roboto, Verdana, sans-serif",
          margin: 0,
          padding: "40px 16px",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            margin: "0 auto",
            maxWidth: "480px",
            padding: "32px",
            border: "1px solid #e5e7eb",
          }}
        >
          <Section>
            <Heading
              style={{
                color: "#111827",
                fontSize: "24px",
                fontWeight: 700,
                textAlign: "center",
                margin: "0 0 24px",
              }}
            >
              Verify Your Email
            </Heading>

            <Text
              style={{
                color: "#374151",
                fontSize: "16px",
                lineHeight: "26px",
              }}
            >
              Hello {username},
            </Text>

            <Text
              style={{
                color: "#4b5563",
                fontSize: "15px",
                lineHeight: "24px",
              }}
            >
              Use the verification code below to verify your email
              address. If you did not request this code, you can
              ignore this email.
            </Text>

            <Section
              style={{
                backgroundColor: "#f3f4f6",
                borderRadius: "10px",
                margin: "28px 0",
                padding: "24px 12px",
                textAlign: "center",
              }}
            >
              <Text
                style={{
                  color: "#6b7280",
                  fontSize: "13px",
                  margin: "0 0 12px",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                }}
              >
                Your verification code
              </Text>

              <Heading
                as="h2"
                style={{
                  color: "#2563eb",
                  fontSize: "36px",
                  fontWeight: 700,
                  letterSpacing: "8px",
                  margin: 0,
                }}
              >
                {otp}
              </Heading>
            </Section>

            <Text
              style={{
                color: "#6b7280",
                fontSize: "14px",
                lineHeight: "22px",
              }}
            >
              For your security, do not share this code with
              anyone.
            </Text>

            <Hr
              style={{
                borderColor: "#e5e7eb",
                margin: "28px 0 20px",
              }}
            />

            <Text
              style={{
                color: "#9ca3af",
                fontSize: "12px",
                lineHeight: "20px",
                textAlign: "center",
              }}
            >
              This is an automated message. Please do not reply
              to this email.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
