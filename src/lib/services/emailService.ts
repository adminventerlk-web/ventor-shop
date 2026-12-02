import { sendEmail } from '@/lib/nodemailer/nodemailer';

// Helper for generic premium layout wrapper
function getEmailWrapper(title: string, bodyContent: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #1a2a4a; padding-bottom: 15px;">
        <h1 style="color: #1a2a4a; margin: 0; font-size: 28px; letter-spacing: 1px;">VENTERPRISE</h1>
        <p style="color: #E53935; margin: 5px 0 0; font-size: 13px; font-weight: bold; letter-spacing: 0.5px;">Your Trusted Online Store for Quality Products</p>
      </div>
      <div style="padding: 10px 0;">
        <h2 style="color: #1a2a4a; font-size: 20px; margin-top: 0; margin-bottom: 15px;">${title}</h2>
        ${bodyContent}
      </div>
      <div style="margin-top: 25px; text-align: center; color: #9ca3af; font-size: 12px; border-top: 1px solid #E5E7EB; padding-top: 15px;">
        <p style="margin: 0 0 5px;">This is an automated message, please do not reply directly.</p>
        <p style="margin: 0; font-weight: bold;">© 2026 VENTERPRISE Canada. All rights reserved.</p>
      </div>
    </div>
  `;
}

export class EmailService {
  /**
   * Sends a Welcome email to a new user
   */
  static async sendWelcomeEmail(to: string, name: string) {
    const title = 'Welcome to VENTERPRISE!';
    const bodyContent = `
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Hello <strong>${name}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Thank you for registering on VENTERPRISE. We are committed to providing you with quality products and a reliable shopping experience across Canada.</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Logged in to your dashboard, you can track orders, update delivery addresses, manage vouchers in your wallet, and explore custom benefits.</p>
      <div style="text-align: center; margin: 25px 0;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="background-color: #1a2a4a; color: #ffffff; padding: 12px 25px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">Start Shopping</a>
      </div>
    `;

    await sendEmail({
      to,
      subject: 'Welcome to VENTERPRISE!',
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends order receipt confirmation
   */
  static async sendOrderConfirmation(to: string, name: string, order: any) {
    const title = `Order Confirmed - #${order.orderNumber}`;

    let itemsHtml = '';
    for (const item of order.items) {
      itemsHtml += `
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333;">${item.name}</td>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333; text-align: center;">${item.quantity}</td>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333; text-align: right;">LKR ${item.price.toFixed(2)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333; text-align: right;">LKR ${item.total.toFixed(2)}</td>
        </tr>
      `;
    }

    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${name}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Thank you for your order! We have received your purchase and our fulfillment team is preparing it. Below is your order summary.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 15px;">
        <thead>
          <tr style="background-color: #f3f4f6;">
            <th style="padding: 10px; text-align: left; color: #1a2a4a;">Item</th>
            <th style="padding: 10px; text-align: center; color: #1a2a4a; width: 60px;">Qty</th>
            <th style="padding: 10px; text-align: right; color: #1a2a4a; width: 80px;">Price</th>
            <th style="padding: 10px; text-align: right; color: #1a2a4a; width: 90px;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <div style="width: 100%; max-width: 300px; margin-left: auto; margin-bottom: 20px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 5px 0; color: #6b7280;">Subtotal:</td>
            <td style="padding: 5px 0; text-align: right; color: #333333;">LKR ${order.subtotal.toFixed(2)}</td>
          </tr>
          ${
            order.discount > 0
              ? `<tr>
            <td style="padding: 5px 0; color: #16803C;">Discount:</td>
            <td style="padding: 5px 0; text-align: right; color: #16803C;">-LKR ${order.discount.toFixed(2)}</td>
          </tr>`
              : ''
          }
          <tr>
            <td style="padding: 5px 0; color: #6b7280;">Shipping:</td>
            <td style="padding: 5px 0; text-align: right; color: #333333;">${
              order.deliveryFee === 0 ? 'FREE' : `LKR ${order.deliveryFee.toFixed(2)}`
            }</td>
          </tr>
          <tr style="border-top: 2px solid #1a2a4a; font-weight: bold;">
            <td style="padding: 10px 0; color: #1a2a4a; font-size: 16px;">Total:</td>
            <td style="padding: 10px 0; text-align: right; color: #1a2a4a; font-size: 16px;">LKR ${order.total.toFixed(2)}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
        <h4 style="margin-top: 0; color: #1a2a4a; margin-bottom: 8px;">Delivery Address</h4>
        <p style="margin: 0; color: #555555; font-size: 14px; line-height: 1.4;">
          <strong>${order.deliveryAddress.fullName}</strong><br />
          ${order.deliveryAddress.addressLine1}${
      order.deliveryAddress.addressLine2 ? `, ${order.deliveryAddress.addressLine2}` : ''
    }<br />
          ${order.deliveryAddress.city}, ${order.deliveryAddress.province} ${order.deliveryAddress.postalCode}<br />
          Phone: ${order.deliveryAddress.phone}
        </p>
      </div>

      <div style="text-align: center;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders" style="background-color: #1a2a4a; color: #ffffff; padding: 10px 20px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">Track Order Status</a>
      </div>
    `;

    await sendEmail({
      to,
      subject: `Order Confirmation - #${order.orderNumber}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends an email notification to user about status updates
   */
  static async sendOrderStatusUpdate(to: string, name: string, orderNumber: string, status: string) {
    const title = `Order Status Update: ${status.replace(/_/g, ' ')}`;

    // Prepare status friendly labels
    let statusDesc = '';
    switch (status) {
      case 'CONFIRMED':
        statusDesc = 'Your order has been confirmed by our staff and is now being packaged.';
        break;
      case 'PROCESSING':
        statusDesc = 'Your order is currently in processing status and is being assembled.';
        break;
      case 'SHIPPED':
        statusDesc = 'Good news! Your package has been handed over to the courier and is shipped.';
        break;
      case 'OUT_FOR_DELIVERY':
        statusDesc = 'Your package is out for delivery today and will reach your address shortly.';
        break;
      case 'DELIVERED':
        statusDesc = 'Your order has been successfully delivered. Thank you for shopping with VENTERPRISE!';
        break;
      case 'CANCELLED':
        statusDesc = 'Your order has been cancelled. If you believe this is an error, please contact customer support.';
        break;
      default:
        statusDesc = `Your order status has updated to: ${status}`;
    }

    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${name}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">The status of your order <strong>#${orderNumber}</strong> has changed.</p>
      <div style="background-color: #f9fafb; padding: 20px; border-left: 4px solid #1a2a4a; border-radius: 4px; margin: 20px 0;">
        <p style="margin: 0; font-size: 16px; color: #1a2a4a; font-weight: bold;">Status: ${status.replace(/_/g, ' ')}</p>
        <p style="margin: 8px 0 0; color: #555555; font-size: 15px; line-height: 1.4;">${statusDesc}</p>
      </div>
      <p style="color: #333333; font-size: 15px;">You can view updates or receipts in your customer portal.</p>
      <div style="text-align: center; margin-top: 25px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders" style="background-color: #1a2a4a; color: #ffffff; padding: 10px 20px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">View Orders</a>
      </div>
    `;

    await sendEmail({
      to,
      subject: `Order #${orderNumber} Status Updated: ${status.replace(/_/g, ' ')}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Community Application / Status Change Approval Email
   */
  static async sendCommunityApproval(to: string, name: string, communityName: string) {
    const title = 'Community Membership Approved!';
    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${name}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">We are pleased to inform you that your request to join the <strong>${communityName}</strong> group has been approved by the administrators.</p>
      <div style="background-color: #f4fbf7; border: 1px solid #16803C; padding: 15px; border-radius: 6px; margin: 20px 0; color: #16803C;">
        <p style="margin: 0; font-weight: bold; font-size: 16px;">🎉 Community Pricing & Vouchers Unlocked!</p>
        <p style="margin: 5px 0 0; font-size: 14px; color: #333333; line-height: 1.4;">
          Exclusive community-level catalog pricing and vouchers targeting <strong>${communityName}</strong> are now active on your profile.
        </p>
      </div>
      <p style="color: #333333; font-size: 15px;">These benefits will be applied automatically when you log in and shop.</p>
      <div style="text-align: center; margin-top: 25px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/shop" style="background-color: #1a2a4a; color: #ffffff; padding: 10px 20px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">Shop Community Deals</a>
      </div>
    `;

    await sendEmail({
      to,
      subject: `Community Membership Confirmed - ${communityName}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Wholesale B2B Application Status Approved Email
   */
  static async sendWholesaleApproval(to: string, name: string, businessName: string) {
    const title = 'Wholesale Account Approved!';
    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${name}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">We are thrilled to let you know that your application for a Wholesale B2B buyer account for <strong>${businessName}</strong> has been <strong>approved</strong>.</p>
      
      <div style="background-color: #f9fafb; border: 1px solid #1a2a4a; padding: 20px; border-radius: 6px; margin: 20px 0;">
        <h4 style="margin-top: 0; color: #1a2a4a; font-size: 16px; margin-bottom: 8px;">Your B2B Benefits</h4>
        <ul style="margin: 0; padding-left: 20px; color: #555555; font-size: 14px; line-height: 1.6;">
          <li>Wholesale-tier base pricing on eligible inventory</li>
          <li>Bulk-purchasing quantity discounts (multi-tier savings)</li>
          <li>Access to Wholesale-only product listings</li>
          <li>Targeted B2B voucher campaigns and offer structures</li>
        </ul>
      </div>

      <p style="color: #333333; font-size: 15px;">Simply log in to your account to view the catalog at wholesale pricing rates.</p>
      <div style="text-align: center; margin-top: 25px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/shop" style="background-color: #E53935; color: #ffffff; padding: 12px 24px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">Enter B2B Portal</a>
      </div>
    `;

    await sendEmail({
      to,
      subject: 'Wholesale B2B Account Approved - VENTERPRISE',
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends email notification to administrators about incoming sales
   */
  static async sendAdminNewOrderNotification(adminEmail: string, order: any) {
    const title = `Alert: New Order Placed - #${order.orderNumber}`;
    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Dear Admin,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">A new order has been received on VENTERPRISE.</p>
      
      <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px; margin: 20px 0;">
        <table style="width: 100%; font-size: 14px;">
          <tr>
            <td style="color: #6b7280; width: 120px; padding: 4px 0;">Order ID:</td>
            <td style="font-weight: bold; color: #333333; padding: 4px 0;">#${order.orderNumber}</td>
          </tr>
          <tr>
            <td style="color: #6b7280; padding: 4px 0;">Customer Type:</td>
            <td style="color: #333333; padding: 4px 0; font-weight: bold;">${order.customerType}</td>
          </tr>
          <tr>
            <td style="color: #6b7280; padding: 4px 0;">Total Amount:</td>
            <td style="color: #1a2a4a; padding: 4px 0; font-weight: bold;">LKR ${order.total.toFixed(2)}</td>
          </tr>
        </table>
      </div>

      <div style="text-align: center; margin-top: 25px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/orders" style="background-color: #1a2a4a; color: #ffffff; padding: 10px 20px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">Manage Orders in Admin Panel</a>
      </div>
    `;

    await sendEmail({
      to: adminEmail,
      subject: `[ADMIN ALERT] New Order Received: #${order.orderNumber}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends confirmation when a new shop registers and is pending Super Admin review
   */
  static async sendShopRegistrationPendingEmail(to: string, ownerName: string, shopName: string) {
    const title = `Shop Application Received: ${shopName}`;
    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${ownerName}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Thank you for registering <strong>${shopName}</strong> on the VENTERPRISE multi-vendor marketplace!</p>
      <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; margin: 20px 0; border-radius: 4px;">
        <p style="margin: 0; color: #92400e; font-weight: bold; font-size: 14px;">Status: Pending Super Admin Approval</p>
        <p style="margin: 5px 0 0; color: #78350f; font-size: 13px;">Our marketplace operations team is reviewing your shop information. You will receive an email as soon as your store is verified and approved.</p>
      </div>
      <p style="color: #6b7280; font-size: 14px;">Once approved, you will be able to access your Vendor Dashboard to upload products with custom sizes/variants and start receiving customer orders.</p>
    `;

    await sendEmail({
      to,
      subject: `[VENTERPRISE] Shop Application Received - ${shopName}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends approval email to vendor when Super Admin approves the store
   */
  static async sendShopApprovalEmail(to: string, ownerName: string, shopName: string, shopSlug: string) {
    const title = `🎉 Congratulations! Your Shop ${shopName} is Approved!`;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://venterprise.vercel.app';
    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${ownerName}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Great news! Your shop <strong>${shopName}</strong> has been officially approved by the VENTERPRISE Super Admin team.</p>
      
      <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 12px 16px; margin: 20px 0; border-radius: 4px;">
        <p style="margin: 0; color: #065f46; font-weight: bold; font-size: 14px;">Status: APPROVED & ACTIVE</p>
        <p style="margin: 5px 0 0; color: #047857; font-size: 13px;">Your store is now featured on the VENTERPRISE home page and marketplace.</p>
      </div>

      <div style="text-align: center; margin: 25px 0;">
        <a href="${appUrl}/vendor" style="background-color: #021838; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block; margin-right: 10px;">Go to Vendor Dashboard</a>
        <a href="${appUrl}/shops/${shopSlug}" style="background-color: #0052CC; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">View Live Store</a>
      </div>
    `;

    await sendEmail({
      to,
      subject: `[APPROVED] Your Shop "${shopName}" is Live on VENTERPRISE!`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends rejection email to vendor if Super Admin rejects the application
   */
  static async sendShopRejectionEmail(to: string, ownerName: string, shopName: string, reason?: string) {
    const title = `Update Regarding Your Shop Application - ${shopName}`;
    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${ownerName}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">Thank you for your interest in selling on VENTERPRISE. After reviewing your store application for <strong>${shopName}</strong>, our administrative team was unable to approve your application at this time.</p>
      
      <div style="background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 12px 16px; margin: 20px 0; border-radius: 4px;">
        <p style="margin: 0; color: #991b1b; font-weight: bold; font-size: 14px;">Decision: Application Rejected</p>
        ${reason ? `<p style="margin: 5px 0 0; color: #7f1d1d; font-size: 13px;">Reason: ${reason}</p>` : ''}
      </div>

      <p style="color: #6b7280; font-size: 14px;">If you have any questions or wish to provide updated documentation, please contact our support team at <a href="mailto:support@venterprise.lk" style="color: #0052CC;">support@venterprise.lk</a>.</p>
    `;

    await sendEmail({
      to,
      subject: `[VENTERPRISE] Shop Application Status Update - ${shopName}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Sends new order notification to a Vendor / Shop Owner
   */
  static async sendVendorOrderNotification(
    vendorEmail: string,
    shopName: string,
    order: any,
    vendorItems: any[]
  ) {
    const title = `🛍️ New Order #${order.orderNumber} for ${shopName}`;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://venterprise.vercel.app';

    let itemsHtml = '';
    let vendorTotal = 0;
    for (const item of vendorItems) {
      vendorTotal += item.total || item.price * item.quantity;
      itemsHtml += `
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333;">
            <strong>${item.name}</strong>
            ${item.variantName ? `<br/><span style="font-size: 12px; color: #0052CC; background: #e0f2fe; padding: 2px 6px; border-radius: 4px;">Variant: ${item.variantName}</span>` : ''}
          </td>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333; text-align: center;">${item.quantity}</td>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333; text-align: right;">LKR ${item.price.toFixed(2)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; color: #333333; text-align: right; font-weight: bold;">LKR ${((item.total || item.price * item.quantity)).toFixed(2)}</td>
        </tr>
      `;
    }

    const bodyContent = `
      <p style="color: #333333; font-size: 16px;">Hello <strong>${shopName}</strong>,</p>
      <p style="color: #333333; font-size: 16px; line-height: 1.5;">You have received a new customer order on VENTERPRISE! Please prepare the items below for dispatch.</p>
      
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 15px; margin: 15px 0;">
        <h3 style="margin: 0 0 10px; color: #021838; font-size: 14px; text-transform: uppercase;">Customer & Delivery Details:</h3>
        <p style="margin: 4px 0; color: #334155; font-size: 14px;"><strong>Customer:</strong> ${order.deliveryAddress?.fullName || 'Customer'}</p>
        <p style="margin: 4px 0; color: #334155; font-size: 14px;"><strong>Phone / WhatsApp:</strong> <a href="tel:${order.deliveryAddress?.phone}" style="color: #0052CC; font-weight: bold;">${order.deliveryAddress?.phone}</a></p>
        <p style="margin: 4px 0; color: #334155; font-size: 14px;"><strong>Delivery Address:</strong> ${order.deliveryAddress?.addressLine1}, ${order.deliveryAddress?.city}, ${order.deliveryAddress?.postalCode}</p>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 15px;">
        <thead>
          <tr style="background-color: #f1f5f9;">
            <th style="padding: 10px; text-align: left; color: #021838;">Item & Variant</th>
            <th style="padding: 10px; text-align: center; color: #021838; width: 60px;">Qty</th>
            <th style="padding: 10px; text-align: right; color: #021838; width: 80px;">Unit Price</th>
            <th style="padding: 10px; text-align: right; color: #021838; width: 90px;">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <div style="text-align: right; margin-bottom: 20px;">
        <p style="font-size: 16px; color: #021838; font-weight: bold;">Shop Items Total: LKR ${vendorTotal.toFixed(2)}</p>
      </div>

      <div style="text-align: center; margin-top: 25px;">
        <a href="${appUrl}/vendor/orders" style="background-color: #021838; color: #ffffff; padding: 12px 25px; border-radius: 4px; text-decoration: none; font-weight: bold; display: inline-block;">View Order in Vendor Dashboard</a>
      </div>
    `;

    await sendEmail({
      to: vendorEmail,
      subject: `[NEW ORDER] #${order.orderNumber} for ${shopName}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Resolves the Super Admin's configured notification email from Global Settings, Admin model, or env
   */
  static async getAdminNotificationEmail(): Promise<string> {
    try {
      const { connectToDatabase } = await import('@/lib/mongodb/mongoose');
      const Setting = (await import('@/models/Setting')).default;
      const Admin = (await import('@/models/Admin')).default;

      await connectToDatabase();
      const settings = await Setting.findOne().select('primaryEmail');
      if (settings?.primaryEmail && settings.primaryEmail.includes('@')) {
        return settings.primaryEmail.trim().toLowerCase();
      }

      const superAdmin = await Admin.findOne({ role: 'SUPER_ADMIN', isActive: true }).select('email');
      if (superAdmin?.email && superAdmin.email.includes('@')) {
        return superAdmin.email.trim().toLowerCase();
      }
    } catch (err) {
      console.warn('Could not fetch admin notification email from DB, using fallback:', err);
    }

    return process.env.ADMIN_EMAIL || process.env.SMTP_USER || 'admin@venterprise.lk';
  }

  /**
   * Sends Export Hub or Advertise With Us inquiry directly to Super Admin's configured email
   */
  static async sendAdminInquiryEmail(data: {
    type: 'EXPORT' | 'ADVERTISE';
    name: string;
    email: string;
    message: string;
  }) {
    const adminEmail = await EmailService.getAdminNotificationEmail();
    const isExport = data.type === 'EXPORT';
    const subjectLabel = isExport ? 'Ceylon Export Hub Inquiry' : 'Advertise With Us Inquiry';
    const title = `New ${subjectLabel}`;

    const bodyContent = `
      <p style="color: #333333; font-size: 15px; line-height: 1.5;">You have received a new inquiry via <strong>VENTERPRISE</strong> (${subjectLabel}).</p>
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">
        <p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Inquiry Type:</strong> ${subjectLabel}</p>
        <p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Customer Name:</strong> ${data.name}</p>
        <p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Customer Email:</strong> <a href="mailto:${data.email}" style="color: #0052CC;">${data.email}</a></p>
        <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #e2e8f0;">
          <p style="margin: 0 0 6px; color: #1e293b; font-size: 14px;"><strong>Message:</strong></p>
          <p style="margin: 0; color: #334155; font-size: 14px; white-space: pre-wrap;">${data.message}</p>
        </div>
      </div>
    `;

    await sendEmail({
      to: adminEmail,
      subject: `[${subjectLabel}] From ${data.name}`,
      html: getEmailWrapper(title, bodyContent),
    });
  }

  /**
   * Notifies Super Admin's email when a new Shop Owner registers a shop
   */
  static async sendAdminNewShopNotification(data: {
    shopName: string;
    ownerName: string;
    ownerEmail: string;
    phone?: string;
    category?: string;
    city?: string;
  }) {
    const adminEmail = await EmailService.getAdminNotificationEmail();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ventor-shop-sooty.vercel.app';
    const title = `New Shop Registration: ${data.shopName}`;

    const bodyContent = `
      <p style="color: #333333; font-size: 15px; line-height: 1.5;">A new Shop Owner has registered a partner store on <strong>VENTERPRISE</strong> and is awaiting your approval.</p>
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">
        <p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Shop Name:</strong> ${data.shopName}</p>
        <p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Owner Name:</strong> ${data.ownerName}</p>
        <p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Owner Email:</strong> <a href="mailto:${data.ownerEmail}" style="color: #0052CC;">${data.ownerEmail}</a></p>
        ${data.phone ? `<p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Phone:</strong> ${data.phone}</p>` : ''}
        ${data.category ? `<p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>Category:</strong> ${data.category}</p>` : ''}
        ${data.city ? `<p style="margin: 6px 0; color: #1e293b; font-size: 14px;"><strong>City:</strong> ${data.city}</p>` : ''}
      </div>
      <div style="text-align: center; margin-top: 20px;">
        <a href="${appUrl}/admin/shops" style="background-color: #021838; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Review & Approve Shop</a>
      </div>
    `;

    await sendEmail({
      to: adminEmail,
      subject: `[New Shop Registered] ${data.shopName} - Pending Approval`,
      html: getEmailWrapper(title, bodyContent),
    });
  }
}
