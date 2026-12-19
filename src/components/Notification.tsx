interface NotificationProps {
  text: string;
  type?: "success" | "error";
}

export default function Notification({
  text,
  type = "success",
}: NotificationProps) {
  return (
    <p className={type === "error" ? "text-error" : "text-success"}>{text}</p>
  );
}
