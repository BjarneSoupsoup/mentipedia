//go:build dev

package baovault

import (
	"os"
)

// This is mandatory in order to actually inject any secrets. It's safer that, when running in production mode,
// the backend cannot mistakenly create or update secrets.
const _SECRETS_WRITE_POLICY = `
	path "secret/*" {
	capabilities = ["create", "update"]
	}
`

func (vault BaoVault) writeGmailApiTokens() {
	if os.Getenv("GMAIL_API_PARENT_CONFIG") == "" {
		logger.Warn("Gmail API parent config not present. Not writing it to vault. It can be fetched from the Google Developer Console, under Gmail API > Clients > Oauth ClientIDs")
	} else {
		err := vault.WriteSecret(GMAIL_API_PARENT_CONFIG_SECRET_PATH, os.Getenv("GMAIL_API_PARENT_CONFIG"))
		if err != nil {
			logger.WithField("error", err).Error("Could not insert secret while seeding")
		}
	}

	if os.Getenv("GMAIL_API_OAUTH_TOKEN") == "" {
		logger.Warn("Gmail API parent config not present. Not writing it to vault. It can be generated with the mentipedia tool gmail-oauth-token-fetcher")
	} else {
		err := vault.WriteSecret(GMAIL_API_OAUTH_TOKEN_SECRET_PATH, os.Getenv("GMAIL_API_OAUTH_TOKEN"))
		if err != nil {
			logger.WithField("error", err).Error("Could not insert secret while seeding")
		}
	}
}

func (vault BaoVault) seed() {
	var logger = logger.WithField("unit", "baoVaultDevSeeder")
	logger.Info("Running dev mode vault seeder.")

	vault.writeGmailApiTokens()
}

func appendAdditionalPolicies(policyData map[string]string) {
	policyData["secrets-write-policy"] = _SECRETS_WRITE_POLICY
}
