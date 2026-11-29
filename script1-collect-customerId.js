if (callbacks.isEmpty()) {
  callbacksBuilder.textInputCallback("Customer ID");
} else {
  var customerId = callbacks.getTextInputCallbacks().get(0);
  var isCustomerIdValid = customerId !== null && customerId !== "";

  if (!isCustomerIdValid) {
    action.goTo("false");
  } else {
    nodeState.putShared("customerId", customerId);

    action.goTo("true");
  }
}