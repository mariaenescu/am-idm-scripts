# Scripts - Maria Enescu

The 3 scripts are written for Scripted Decision nodes (Next Generation, with `true` and `false` outcomes):

## Flow

```
Start
  |
  v
script1-collect-customerId.js  --(false)--> Failure
  | (true: stores customerId in state)
  v
script2-fetch-user-details.js  --(false)--> Failure
  | (true: HTTP call -> stores firstName, lastName, email)
  v
script3-create-idm-user.js     --(false)--> Failure
  | (true: creates user in IDM, stores userId)
  v
Success
```

## Notes

- In the PingAM 8 documentation, `sharedState` is marked as deprecated and removed in the next-generation scripting engine, so I used `nodeState.putShared()` and `nodeState.get()`, which read and write to the same shared journey state

- In `script2-fetch-user-details.js`, `BASE_URL` is left as `""` (placeholder) and needs to be replaced with the actual service URL (the script assumes `GET {BASE_URL}/{customerId}` returning a JSON with `firstName`, `lastName` and `email`, if authentication is needed, a `token` field can be added to `options`)

- In `script3-create-idm-user.js`, `userName` is set to `email` and the created `_id` is stored in state as `userId`. For the `openidm` binding to be available, the PingAM instance must be integrated with PingIDM

- Without access to a live PingAM/PingIDM instance, I verified the scripts locally in Node.js by mocking the documented bindings, covering both the full flow and the error cases
