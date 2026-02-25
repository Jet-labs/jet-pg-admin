import React, { useEffect } from "react";
import Editor from "@monaco-editor/react";
import { GitHubLight, GitHubDark } from "./monacoThemes";
import PropTypes from "prop-types";
import { useTheme } from "../../../logic/contexts/themeContext";

// Define the name we'll use for the themes in Monaco
const GITHUB_LIGHT_THEME_NAME = 'github-light';
const GITHUB_DARK_THEME_NAME = 'github-dark'; 

export const CodeEditorField = ({
  readOnly,
  disabled, // disabled prop will also make it readOnly in Monaco
  code,
  setCode,
  language = "json", // Monaco supports 'json', 'javascript', 'sql', 'pgsql' directly
  height = "200px",
  outlined = true,
  rounded = true,
  className = "",
  wordWrap = true,
}) => {
  const { isDarkMode } = useTheme();

  const handleEditorWillMount = (monaco) => {
    // Register the themes using the imported JSON data
    monaco.editor.defineTheme(GITHUB_LIGHT_THEME_NAME, GitHubLight);
    monaco.editor.defineTheme(GITHUB_DARK_THEME_NAME, GitHubDark);
  };

  // Monaco options
  const editorOptions = {
    readOnly: readOnly || disabled,
    autoClosingBrackets: 'always',
    autoClosingQuotes: 'always',
    insertSpaces: false,
    tabSize: 4,
    minimap: { enabled: false },
    fontSize: 13,
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    lineNumbersMinChars: 2,
    folding: true,
    wordWrap: wordWrap ? 'on' : 'off',
    fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
    fontLigatures: true,
    padding: { top: 10, bottom: 10 },
  };

  return (
    <div className={`${className} ${rounded ? "rounded-md" : ""} ${outlined ? "border border-border" : ""} overflow-hidden min-w-[300px]`}>
      <Editor
        height={height}
        defaultLanguage={language}
        value={code}
        onChange={(value) => setCode && setCode(value || "")}
        beforeMount={handleEditorWillMount}
        options={editorOptions}
        theme={isDarkMode ? GITHUB_DARK_THEME_NAME : GITHUB_LIGHT_THEME_NAME}
      />
    </div>
  );
};

CodeEditorField.propTypes = {
  readOnly: PropTypes.bool,
  disabled: PropTypes.bool,
  code: PropTypes.string,
  setCode: PropTypes.func,
  language: PropTypes.string,
  height: PropTypes.string,
  outlined: PropTypes.bool,
  rounded: PropTypes.bool,
  wordWrap: PropTypes.bool,
};
