var BASE_URL = ""; // placeholder

var customerId = nodeState.get("customerId");
var isCustomerIdValid = customerId !== null && customerId !== "";

if (!isCustomerIdValid) {
  action.goTo("false");
} else {
  try {
    var options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      }
    };
    var requestURL = `${BASE_URL}/${encodeURIComponent(customerId)}`;
    var response = httpClient.send(requestURL, options).get();

    if (response.status === 200) {
      var user = JSON.parse(response.text());
      var isUserValid = user && user.firstName && user.lastName && user.email;

      if (isUserValid) {
        nodeState.putShared("firstName", user.firstName);
        nodeState.putShared("lastName", user.lastName);
        nodeState.putShared("email", user.email);

        action.goTo("true");
      } else {
        logger.error("Response is missing firstName, lastName or email");
        action.goTo("false");
      }
    } else {
      logger.error("Unexpected response: " + response.status + " " + response.statusText);
      action.goTo("false");
    }
  } catch (e) {
    logger.error("HTTP call failed: " + e.message);
    action.goTo("false");
  }
}