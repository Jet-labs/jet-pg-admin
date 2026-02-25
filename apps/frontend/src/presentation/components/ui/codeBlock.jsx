import React, { useState, useRef, useEffect } from "react";
import { IoCodeOutline } from "react-icons/io5";
import { FiCopy, FiCheck, FiMaximize, FiMinimize } from "react-icons/fi";
import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";
import PropTypes from "prop-types";
import { useTheme } from "../../../logic/contexts/themeContext";
import { Button, Typography, Card, Space } from "antd";

const { Text } = Typography;

export const CodeBlock = ({
  code,
  language = "plaintext",
  showLineNumbers = false,
  wrapText = true,
  maxHeight = "500px",
}) => {
  const { isDarkMode } = useTheme();
  const theme = isDarkMode ? "dark" : "light";
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [highlightedCode, setHighlightedCode] = useState("");
  const [displayedCode, setDisplayedCode] = useState(code || "");
  const codeRef = useRef(null);

  useEffect(() => {
    if (typeof code !== "string") {
      setDisplayedCode("");
      setHighlightedCode("");
      return;
    }

    let processedCode = code;

    if (language === "json") {
      try {
        const parsed = JSON.parse(code);
        processedCode = JSON.stringify(parsed, null, 2);
      } catch (error) {
        console.warn("Invalid JSON provided. Will display as-is.", error);
      }
    }

    setDisplayedCode(processedCode);

    try {
      if (language === "plaintext") {
        const escaped = processedCode
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        setHighlightedCode(escaped);
      } else {
        const highlighted = hljs.highlight(processedCode, { language }).value;
        setHighlightedCode(highlighted);
      }
    } catch (error) {
      console.warn(
        "Failed to highlight code. Falling back to auto-detect.",
        error
      );
      const highlighted = hljs.highlightAuto(processedCode).value;
      setHighlightedCode(highlighted);
    }
  }, [code, language]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(displayedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const renderCodeWithLineNumbers = () => {
    const lines = (displayedCode || "").split("\n");

    return lines.map((line, index) => (
      <div key={index} className="flex">
        {showLineNumbers && (
          <Text
            type="secondary"
            style={{
              width: 32,
              textAlign: "right",
              paddingRight: 8,
              userSelect: "none",
              fontSize: 11,
            }}
          >
            {index + 1}
          </Text>
        )}
        <div className="flex-1">
          {highlightedCode ? (
            language === "plaintext" ? (
              <Text code style={{ fontSize: 12, background: "transparent", border: "none" }}>
                {line || " "}
              </Text>
            ) : (
              <div
                dangerouslySetInnerHTML={{
                  __html: highlightedCode.split("\n")[index] || line || " ",
                }}
              />
            )
          ) : (
              <Text code style={{ fontSize: 12, background: "transparent", border: "none" }}>
              {line || " "}
              </Text>
          )}
        </div>
      </div>
    ));
  };

  const getLanguageDisplay = () => {
    const languageMap = {
      js: "JavaScript",
      jsx: "React JSX",
      ts: "TypeScript",
      tsx: "React TSX",
      py: "Python",
      java: "Java",
      c: "C",
      cpp: "C++",
      cs: "C#",
      go: "Go",
      html: "HTML",
      css: "CSS",
      json: "JSON",
      md: "Markdown",
      php: "PHP",
      rb: "Ruby",
      rust: "Rust",
      sql: "SQL",
      sh: "Shell",
      xml: "XML",
      yaml: "YAML",
      plaintext: "Plain Text",
    };

    return (
      languageMap[language] ||
      language.charAt(0).toUpperCase() + language.slice(1)
    );
  };

  return (
    <Card
      size="small"
      style={{
        maxHeight: expanded ? "none" : maxHeight,
        overflow: "auto",
      }}
      styles={{
        body: { padding: 0 },
        header: { padding: "4px 12px", minHeight: "auto" },
      }}
      title={
        <Space size="small">
          <IoCodeOutline
            className={theme === "dark" ? "text-muted-foreground" : "text-muted-foreground"}
          />
          <Text type="secondary" style={{ fontSize: 11 }}>
            {getLanguageDisplay()}
          </Text>
        </Space>
      }
      extra={
        <Space size={4}>
          <Button
            type="text"
            size="small"
            onClick={toggleExpand}
            icon={expanded ? <FiMinimize size={12} /> : <FiMaximize size={12} />}
            style={{ fontSize: 11 }}
          >
            {expanded ? "Collapse" : "Expand"}
          </Button>
          <Button
            type="text"
            size="small"
            onClick={copyToClipboard}
            icon={
              copied ? (
                <FiCheck size={12} className="text-green-500" />
              ) : (
                <FiCopy size={12} />
              )
            }
            style={{ fontSize: 11 }}
          >
            {copied ? "Copied!" : "Copy"}
          </Button>
        </Space>
      }
    >
      <div
        ref={codeRef}
        className={`p-4 font-mono text-sm overflow-y-auto h-full ${
          wrapText
            ? "whitespace-pre-wrap break-words"
            : "whitespace-pre overflow-x-auto"
          } ${theme === "dark" ? "bg-muted" : "bg-background"}`}
      >
        {renderCodeWithLineNumbers()}
      </div>
    </Card>
  );
};

CodeBlock.propTypes = {
  code: PropTypes.string.isRequired,
  language: PropTypes.string,
  showLineNumbers: PropTypes.bool,
  wrapText: PropTypes.bool,
  maxHeight: PropTypes.string,
  theme: PropTypes.string,
};
