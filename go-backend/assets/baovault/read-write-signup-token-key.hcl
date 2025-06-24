path "transit/keys/signup-email-url-token-key" {
  capabilities = ["read", "create", "update"]
}

path "transit/hmac/signup-email-url-token-key" {
  capabilities = ["update"]
}

path "transit/verify/signup-email-url-token-key" {
  capabilities = ["update"]
}
