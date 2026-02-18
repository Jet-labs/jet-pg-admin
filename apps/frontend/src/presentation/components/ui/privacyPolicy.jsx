import React from "react";
import { Collapse, Typography, List } from "antd";

const { Title, Paragraph, Text, Link: AntLink } = Typography;

const PrivacyPolicy = () => {
  const sections = [
    {
      key: "information",
      label: "1. Information We Collect",
      children: (
        <List
          size="small"
          dataSource={[
            <>
              <Text strong>Account Information:</Text> When users register, we
              collect personal information such as name, email address, and
              payment details.
            </>,
            <>
              <Text strong>Usage Data:</Text> We collect information about how
              users interact with the platform, including API requests, forms
              created, and form submissions.
            </>,
            <>
              <Text strong>Log Data:</Text> Our servers automatically collect
              information such as IP addresses, browser type, and access times
              when users visit the platform.
            </>,
          ]}
          renderItem={(item) => <List.Item>{item}</List.Item>}
        />
      ),
    },
    {
      key: "use",
      label: "2. Use of Information",
      children: (
        <>
          <Paragraph>
            We use personal information to provide and improve our services,
            including:
          </Paragraph>
          <List
            size="small"
            dataSource={[
              "Account management",
              "Generating forms and submission endpoints",
              "Processing payments for paid plans",
              "Communicating important updates and notifications",
            ]}
            renderItem={(item) => <List.Item>{item}</List.Item>}
          />
          <Paragraph>
            Usage and log data are used for troubleshooting, security, and
            analytics to enhance the platform.
          </Paragraph>
        </>
      ),
    },
    {
      key: "sharing",
      label: "3. Data Sharing",
      children: (
        <List
          size="small"
          dataSource={[
            <>
              <Text strong>Third-Party Services:</Text> We may share your data
              with third-party service providers who assist with payment
              processing, data storage, and analytics.
            </>,
            <>
              <Text strong>Legal Requirements:</Text> We may disclose personal
              data to comply with legal obligations, enforce our terms, or
              protect the rights, property, or safety of Jet Forms, our users,
              or others.
            </>,
          ]}
          renderItem={(item) => <List.Item>{item}</List.Item>}
        />
      ),
    },
    {
      key: "security",
      label: "4. Data Security",
      children: (
        <>
          <Paragraph>
            Jet Forms implements industry-standard security measures to protect
            your data from unauthorized access, alteration, disclosure, or
            destruction.
          </Paragraph>
          <Paragraph>
            However, no method of data transmission over the internet is 100%
            secure, and we cannot guarantee absolute security.
          </Paragraph>
        </>
      ),
    },
    {
      key: "retention",
      label: "5. Data Retention",
      children: (
        <>
          <Paragraph>
            We retain user data for as long as necessary to provide services or
            comply with legal obligations.
          </Paragraph>
          <Paragraph>
            Users can request the deletion of their data at any time by
            contacting <Text strong>support@jetforms.live</Text>.
          </Paragraph>
        </>
      ),
    },
    {
      key: "rights",
      label: "6. Your Rights",
      children: (
        <>
          <Paragraph>
            Users have the right to access, correct, or delete their personal
            data.
          </Paragraph>
          <Paragraph>
            Users may also object to the processing of their personal data or
            request data portability where applicable.
          </Paragraph>
        </>
      ),
    },
    {
      key: "compliance",
      label: "7. Non-Compliance with Regulations",
      children: (
        <>
          <Paragraph>
            Jet Forms is not compliant with any regional privacy or data
            protection regulations, including but not limited to GDPR, CCPA, or
            other applicable laws.
          </Paragraph>
          <Paragraph>
            Users should be aware of this before using the platform and are
            responsible for understanding their obligations when using Jet Forms
            in regions with specific privacy laws.
          </Paragraph>
        </>
      ),
    },
    {
      key: "changes",
      label: "8. Changes to the Privacy Policy",
      children: (
        <Paragraph>
          Jet Forms may update this policy from time to time. Users will be
          notified of any significant changes, and continued use of the platform
          constitutes acceptance of those changes.
        </Paragraph>
      ),
    },
    {
      key: "contact",
      label: "9. Contact Information",
      children: (
        <Paragraph>
          For questions or concerns regarding this Privacy Policy, please contact
          us at <Text strong>support@jetforms.live</Text>.
        </Paragraph>
      ),
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Title level={2}>Privacy Policy</Title>
      <Paragraph>
        <Text strong>Effective Date:</Text> 10/09/2024
      </Paragraph>
      <Paragraph>
        Jet Forms respects your privacy and is committed to protecting your
        personal data. This Privacy Policy outlines how we collect, use, and
        safeguard your information. Please note that Jet Forms is not compliant
        with any specific privacy or data protection regulations, including but
        not limited to GDPR (General Data Protection Regulation) or CCPA
        (California Consumer Privacy Act).
      </Paragraph>
      <Collapse items={sections} size="small" />
    </div>
  );
};

export default PrivacyPolicy;
