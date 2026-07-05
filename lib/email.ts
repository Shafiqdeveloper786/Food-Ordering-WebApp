import nodemailer from "nodemailer";

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

// Initialize Transporter
const getTransporter = () => {
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.warn("⚠️ Nodemailer warning: EMAIL_USER or EMAIL_PASS environment variables are missing.");
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
};

/**
 * Sends a welcome email to newly registered users
 */
export async function sendWelcomeEmail(toEmail: string, userName: string) {
  try {
    const transporter = getTransporter();
    const mailOptions = {
      from: `"Massimo" <${EMAIL_USER}>`,
      to: toEmail,
      subject: "Welcome to Massimo! 🍕",
      html: `
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fcf6f6; padding: 40px 10px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
          <tr>
            <td align="center">
              <table width="600" border="0" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); border: 1px solid #f3e8e8;">
                <!-- Header Banner -->
                <tr>
                  <td align="center" style="background-color: #ef4444; padding: 40px 20px;">
                    <span style="font-size: 40px;">🍕</span>
                    <h1 style="color: #ffffff; margin: 10px 0 0 0; font-size: 28px; text-transform: uppercase; letter-spacing: 2px; font-weight: 800;">Massimo</h1>
                  </td>
                </tr>
                <!-- Body Content -->
                <tr>
                  <td style="padding: 40px 30px; color: #4b5563;">
                    <h2 style="color: #1f2937; margin-top: 0; font-size: 20px; font-weight: 700;">Hi ${userName},</h2>
                    <p style="font-size: 15px; line-height: 1.6; margin-bottom: 20px;">
                      We're absolutely thrilled to welcome you to the Massimo family! You've successfully created your account.
                    </p>
                    <p style="font-size: 15px; line-height: 1.6; margin-bottom: 30px;">
                      Get ready to explore our handcrafted Italian pastas, flame-grilled gourmet burgers, and authentic stone-baked pizzas. Order your favorite dishes in just a few clicks and track them live to your door!
                    </p>
                    <!-- Button -->
                    <table border="0" cellspacing="0" cellpadding="0" align="center" style="margin-bottom: 20px;">
                      <tr>
                        <td align="center" style="background-color: #ef4444; border-radius: 8px;">
                          <a href="http://localhost:3000" target="_blank" style="display: inline-block; padding: 12px 30px; color: #ffffff; text-decoration: none; font-size: 15px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                            Browse Our Menu
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <!-- Footer -->
                <tr>
                  <td align="center" style="padding: 20px; border-top: 1px solid #f3e8e8; background-color: #faf7f7; color: #9ca3af; font-size: 12px;">
                    <p style="margin: 0;">© ${new Date().getFullYear()} Massimo. All rights reserved.</p>
                    <p style="margin: 5px 0 0 0;">Need help? <a href="http://localhost:3000/contact" style="color: #ef4444; text-decoration: none;">Contact Support</a></p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✉️ Welcome email successfully sent to ${toEmail}. Message ID: ${info.messageId}`);
    return { success: true, id: info.messageId };
  } catch (error: any) {
    console.error(`❌ Failed to send welcome email to ${toEmail}:`, error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Sends an order confirmation email to the user when they place a successful order
 */
export async function sendOrderConfirmationEmail(toEmail: string, orderData: any) {
  try {
    const transporter = getTransporter();
    const orderShortId = orderData._id.toString().slice(-6).toUpperCase();

    // Map order items to html rows
    const itemsHtml = orderData.items
      .map(
        (item: any) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #f3e8e8; font-size: 14px; color: #4b5563;">
            <strong style="color: #1f2937;">${item.name}</strong>
            ${item.option ? `<br/><span style="font-size: 11px; color: #9ca3af;">Option: ${item.option}</span>` : ""}
          </td>
          <td align="center" style="padding: 12px 0; border-bottom: 1px solid #f3e8e8; font-size: 14px; color: #4b5563;">
            ${item.quantity}
          </td>
          <td align="right" style="padding: 12px 0; border-bottom: 1px solid #f3e8e8; font-size: 14px; font-weight: bold; color: #1f2937;">
            $${(item.price * item.quantity).toFixed(2)}
          </td>
        </tr>
      `
      )
      .join("");

    const mailOptions = {
      from: `"Massimo" <${EMAIL_USER}>`,
      to: toEmail,
      subject: `Order Confirmation #ORD-${orderShortId} 🍕`,
      html: `
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fcf6f6; padding: 40px 10px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
          <tr>
            <td align="center">
              <table width="600" border="0" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); border: 1px solid #f3e8e8;">
                <!-- Header Banner -->
                <tr>
                  <td align="center" style="background-color: #ef4444; padding: 30px 20px;">
                    <span style="font-size: 32px;">🛒</span>
                    <h1 style="color: #ffffff; margin: 8px 0 0 0; font-size: 24px; text-transform: uppercase; letter-spacing: 2px; font-weight: 800;">Order Received!</h1>
                    <p style="color: #fca5a5; margin: 5px 0 0 0; font-size: 14px;">Order reference: #ORD-${orderShortId}</p>
                  </td>
                </tr>
                <!-- Body Content -->
                <tr>
                  <td style="padding: 30px; color: #4b5563;">
                    <p style="font-size: 15px; line-height: 1.6; margin-top: 0;">
                      Thank you for your order! We are currently preparing your delicious food. You can track your order live on our website.
                    </p>

                    <!-- Order Info Summary Box -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="12" style="background-color: #fbf8f8; border-radius: 8px; margin: 20px 0; border: 1px solid #f3e8e8;">
                      <tr>
                        <td width="50%" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Delivery Address</strong>
                          <span style="color: #4b5563; font-weight: 600;">${orderData.deliveryAddress}</span>
                        </td>
                        <td width="50%" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Estimated Arrival</strong>
                          <span style="color: #ef4444; font-weight: 700;">${orderData.estimatedDeliveryMinutes} Minutes ⏱️</span>
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Payment Method</strong>
                          <span style="color: #4b5563; font-weight: 600;">${orderData.paymentMethod === "COD" ? "Cash on Delivery (COD) 💵" : "Credit Card 💳"}</span>
                        </td>
                        <td width="50%" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Contact Phone</strong>
                          <span style="color: #4b5563; font-weight: 600;">${orderData.phoneNumber}</span>
                        </td>
                      </tr>
                    </table>

                    <!-- Items Table -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 25px 0;">
                      <thead>
                        <tr>
                          <th align="left" style="padding-bottom: 8px; border-bottom: 2px solid #ef4444; font-size: 11px; text-transform: uppercase; color: #9ca3af;">Item</th>
                          <th align="center" style="padding-bottom: 8px; border-bottom: 2px solid #ef4444; font-size: 11px; text-transform: uppercase; color: #9ca3af;">Qty</th>
                          <th align="right" style="padding-bottom: 8px; border-bottom: 2px solid #ef4444; font-size: 11px; text-transform: uppercase; color: #9ca3af;">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${itemsHtml}
                      </tbody>
                    </table>

                    <!-- Total Block -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="4" style="margin-top: 10px;">
                      <tr>
                        <td align="right" style="font-size: 14px; color: #4b5563;">Subtotal:</td>
                        <td align="right" width="100" style="font-size: 14px; font-weight: bold; color: #4b5563;">$${orderData.totalAmount.toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td align="right" style="font-size: 14px; color: #4b5563;">Delivery Fee:</td>
                        <td align="right" width="100" style="font-size: 14px; font-weight: bold; color: #22c55e;">FREE</td>
                      </tr>
                      <tr>
                        <td align="right" style="font-size: 16px; font-weight: bold; color: #1f2937; padding-top: 10px;">Grand Total:</td>
                        <td align="right" width="100" style="font-size: 18px; font-weight: 800; color: #ef4444; padding-top: 10px; border-top: 1px solid #ef4444;">$${orderData.totalAmount.toFixed(2)}</td>
                      </tr>
                    </table>

                    <!-- Track Order Link -->
                    <table border="0" cellspacing="0" cellpadding="0" align="center" style="margin: 30px auto 10px auto;">
                      <tr>
                        <td align="center" style="background-color: #ef4444; border-radius: 8px;">
                          <a href="http://localhost:3000/orders/${orderData._id}" target="_blank" style="display: inline-block; padding: 12px 30px; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                            Track Your Order Live
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <!-- Footer -->
                <tr>
                  <td align="center" style="padding: 20px; border-top: 1px solid #f3e8e8; background-color: #faf7f7; color: #9ca3af; font-size: 12px;">
                    <p style="margin: 0;">© ${new Date().getFullYear()} Massimo. All rights reserved.</p>
                    <p style="margin: 5px 0 0 0;">Need help? <a href="http://localhost:3000/contact" style="color: #ef4444; text-decoration: none;">Contact Support</a></p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✉️ Order confirmation email successfully sent to ${toEmail}. Message ID: ${info.messageId}`);
    return { success: true, id: info.messageId };
  } catch (error: any) {
    console.error(`❌ Failed to send order confirmation email to ${toEmail}:`, error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Sends a contact inquiry message to the administrator (muhammadshafiqchohan12@gmail.com)
 */
export async function sendContactInquiryEmail(contactData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const adminEmail = "muhammadshafiqchohan12@gmail.com";
  try {
    const transporter = getTransporter();
    const mailOptions = {
      from: `"Massimo Contact Form" <${EMAIL_USER}>`,
      to: adminEmail,
      replyTo: contactData.email,
      subject: `New Contact Message: ${contactData.subject || "No Subject"} ✉️`,
      html: `
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fcf6f6; padding: 40px 10px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
          <tr>
            <td align="center">
              <table width="600" border="0" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); border: 1px solid #f3e8e8;">
                <!-- Header Banner -->
                <tr>
                  <td align="center" style="background-color: #ef4444; padding: 30px 20px;">
                    <span style="font-size: 32px;">✉️</span>
                    <h1 style="color: #ffffff; margin: 8px 0 0 0; font-size: 24px; text-transform: uppercase; letter-spacing: 2px; font-weight: 800;">New Contact Inquiry</h1>
                  </td>
                </tr>
                <!-- Body Content -->
                <tr>
                  <td style="padding: 30px; color: #4b5563;">
                    <p style="font-size: 15px; line-height: 1.6; margin-top: 0;">
                      You have received a new message from the contact form on Massimo.
                    </p>

                    <!-- Contact details -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="12" style="background-color: #fbf8f8; border-radius: 8px; margin: 20px 0; border: 1px solid #f3e8e8;">
                      <tr>
                        <td width="50%" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Sender Name</strong>
                          <span style="color: #4b5563; font-weight: 600;">${contactData.name}</span>
                        </td>
                        <td width="50%" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Sender Email</strong>
                          <span style="color: #4b5563; font-weight: 600;"><a href="mailto:${contactData.email}" style="color: #ef4444; text-decoration: none;">${contactData.email}</a></span>
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="font-size: 13px;">
                          <strong style="color: #9ca3af; text-transform: uppercase; font-size: 10px; display: block; margin-bottom: 2px;">Subject</strong>
                          <span style="color: #4b5563; font-weight: 600;">${contactData.subject || "N/A"}</span>
                        </td>
                      </tr>
                    </table>

                    <!-- Message text -->
                    <div style="background-color: #faf7f7; border-left: 4px solid #ef4444; padding: 15px; border-radius: 4px; font-style: italic; color: #374151; font-size: 14px; line-height: 1.6;">
                      "${contactData.message.replace(/\n/g, "<br/>")}"
                    </div>
                  </td>
                </tr>
                <!-- Footer -->
                <tr>
                  <td align="center" style="padding: 20px; border-top: 1px solid #f3e8e8; background-color: #faf7f7; color: #9ca3af; font-size: 12px;">
                    <p style="margin: 0;">© ${new Date().getFullYear()} Massimo. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✉️ Contact inquiry email successfully forwarded to ${adminEmail}. Message ID: ${info.messageId}`);
    return { success: true, id: info.messageId };
  } catch (error: any) {
    console.error(`❌ Failed to forward contact email to ${adminEmail}:`, error.message);
    return { success: false, error: error.message };
  }
}
