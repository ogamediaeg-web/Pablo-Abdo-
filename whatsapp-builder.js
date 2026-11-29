/**
 * بناء رسالة واتساب منظمة بدون تكرار الأسعار عند اختيار حجم أو وزن
 */
export function buildWhatsAppOrderMessage({ settings, cart, orderType, customer, paymentMethod, subtotal, deliveryFee, total }) {
  const orderTypeLabels = {
    delivery: "توصيل (Delivery)",
    pickup: "استلام من المطعم (Pickup)",
    dineIn: `تناول داخل المطعم (طاولة رقم: ${customer.tableNumber || "غير محدد"})`
  };

  let lines = [
    `*طلب جديد - ${settings.restaurantName}*`,
    `━━━━━━━━━━━━━━━━━━`,
    `*نوع الطلب:* ${orderTypeLabels[orderType] || orderType}`,
    `*الاسم:* ${customer.name}`,
    `*رقم الهاتف:* ${customer.phone}`
  ];

  if (orderType === "delivery" && customer.address) {
    lines.push(`*العنوان:* ${customer.address}`);
  }

  lines.push(`━━━━━━━━━━━━━━━━━━`);
  lines.push(`*تفاصيل الطلب:*`);

  cart.forEach((item, idx) => {
    const variantPart = item.selectedVariant ? ` (${item.selectedVariant.name})` : "";
    const itemTotal = item.unitPrice * item.qty;
    lines.push(`${idx + 1}. *${item.name}${variantPart}* × ${item.qty} = ${itemTotal} ج.م`);

    if (item.selectedAddons && item.selectedAddons.length > 0) {
      const addonsStr = item.selectedAddons.map(a => `${a.name} (+${a.price} ج.م)`).join("، ");
      lines.push(`   + إضافات: ${addonsStr}`);
    }
    if (item.notes) {
      lines.push(`   _ملاحظة: ${item.notes}_`);
    }
  });

  lines.push(`━━━━━━━━━━━━━━━━━━`);
  lines.push(`*المجموع الفرعي:* ${subtotal} ج.م`);
  if (orderType === "delivery") {
    lines.push(`*رسوم التوصيل:* ${deliveryFee} ج.م`);
  }
  lines.push(`*الإجمالي النهائي:* ${total} ج.م`);
  lines.push(`*طريقة الدفع:* ${paymentMethod.name}`);

  if (paymentMethod.requiresReceipt) {
    lines.push(`
📌 _ملاحظة: يرجى إرفاق صورة إيصال التحويل هنا في المحادثة لتأكيد الطلب._`);
  }

  return encodeURIComponent(lines.join("
"));
}
