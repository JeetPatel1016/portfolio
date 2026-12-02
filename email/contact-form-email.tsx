import {
  Html,
  Body,
  Head,
  Heading,
  Hr,
  Container,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type ContactFormEmailProps = {
  name: string;
  topic: string;
  message: string;
  senderEmail: string;
};

export default function ContactFormEmail({ name, topic, message, senderEmail }: ContactFormEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New message from your portfolio site</Preview>
      <Body style={{ backgroundColor: "#f4f4f5", color: "#09090b", fontFamily: "sans-serif" }}>
        <Container>
          <Section style={{ backgroundColor: "#ffffff", margin: "40px 0", padding: "16px 40px", borderRadius: 6 }}>
            <Heading as="h2">New message from the portfolio contact form</Heading>
            <Text>Topic: {topic}</Text>
            <Text style={{ whiteSpace: "pre-wrap" }}>{message}</Text>
            <Hr />
            <Text>From: {name ? `${name} <${senderEmail}>` : senderEmail}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
