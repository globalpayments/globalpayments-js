import encodeEntities from "../../internal/lib/encode-entities";
import Events from "../../internal/lib/events";
import paymentFieldId from "../../internal/lib/payment-field-id";

/**
 * Sets the value of a hosted field
 *
 * @param text The desired input value
 */
export default (text: string) => {
  const el = document.getElementById(paymentFieldId) as HTMLInputElement | null;
  if (!el) {
    return;
  }

  el.setAttribute("value", encodeEntities(text));
  // The attribute is only the default value. Once the field has been typed in,
  // by the shopper or by the browser's autofill, the field shows the value
  // property, so set that too or the new value never shows up.
  el.value = text;

  // trigger events on the target element
  Events.trigger("keyup", el);
  Events.trigger("input", el);
};
