// src/components/ReusableAlert.tsx
import React from "react";
import { Alert, AlertProps, CheckIcon } from "@mantine/core";
import { FiAlertCircle } from "react-icons/fi";
import { FaExclamationTriangle, FaInfoCircle } from "react-icons/fa";


// Define the props for the reusable alert component
interface ReusableAlertProps extends AlertProps {
  iconType?: "success" | "error" | "info" | "warning";
}

// Reusable Alert component
const AlertPopUp: React.FC<ReusableAlertProps> = ({
  iconType,
  children,
  ...props
}) => {
  let icon = null;

  // Determine the icon based on the iconType prop
  switch (iconType) {
    case "success":
      icon = <CheckIcon size={16} />;
      break;
    case "error":
      icon = <FiAlertCircle size={16} />;
      break;
    case "info":
      icon = <FaInfoCircle size={16} />;
      break;
    case "warning":
      icon = <FaExclamationTriangle size={16} />;
      break;
    default:
      break;
  }

  return (
    <Alert icon={icon} {...props}>
      {children}
    </Alert>
  );
};

export default AlertPopUp;
