import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

const COPY = {
  "zh-CN": {
    register: { subject: "视频时光机 - 注册验证码", action: "完成注册" },
    reset: { subject: "视频时光机 - 重置密码验证码", action: "重置密码" },
    intro: (action: string) => `您正在${action}，验证码为：`,
    ttl: "验证码 10 分钟内有效。如非本人操作，请忽略此邮件。",
    brand: "视频时光机 Video Time Machine",
  },
  en: {
    register: { subject: "Video Time Machine - Sign-up code", action: "complete your sign-up" },
    reset: { subject: "Video Time Machine - Password reset code", action: "reset your password" },
    intro: (action: string) => `Use the following code to ${action}:`,
    ttl: "This code expires in 10 minutes. If you didn't request it, you can ignore this email.",
    brand: "Video Time Machine",
  },
} as const;

export async function sendCodeEmail(
  to: string,
  code: string,
  purpose: "register" | "reset",
  lang: "zh-CN" | "en"
) {
  const c = COPY[lang];
  const { subject, action } = c[purpose];
  const intro = c.intro(action);
  const html = `<!doctype html><html><body style="margin:0;background:#f7f5fd;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#fff;border-radius:16px;border:1px solid #e5e0f4;padding:32px">
<tr><td style="font-size:15px;font-weight:600;color:#171326">${c.brand}</td></tr>
<tr><td style="padding-top:20px;font-size:14px;color:#4e4762">${intro}</td></tr>
<tr><td style="padding:18px 0"><div style="font-size:32px;font-weight:700;letter-spacing:8px;color:#4c2fd6;background:#efeaff;border-radius:12px;padding:16px;text-align:center;font-family:Consolas,Menlo,monospace">${code}</div></td></tr>
<tr><td style="font-size:12px;color:#7d7595;line-height:1.6">${c.ttl}</td></tr>
</table></td></tr></table></body></html>`;

  await getTransporter().sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    subject,
    text: `${intro} ${code}\n\n${c.ttl}`,
    html,
  });
}
