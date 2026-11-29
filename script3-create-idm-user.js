var firstName = nodeState.get("firstName");
var lastName = nodeState.get("lastName");
var email = nodeState.get("email");
var isUserDataValid = firstName && lastName && email;

if (!isUserDataValid) {
  action.goTo("false");
} else {
  try {
    var newUser = openidm.create("managed/user", null, {
      "userName": email,
      "mail": email,
      "givenName": firstName,
      "sn": lastName
    });

    nodeState.putShared("userId", newUser._id);

    action.goTo("true");
  } catch (e) {
    logger.error("Failed to create user in IDM: " + e.message);
    action.goTo("false");
  }
}