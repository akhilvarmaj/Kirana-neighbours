ALTER TABLE customers DROP CONSTRAINT IF EXISTS customers_phone_e164_key;
ALTER TABLE customers ADD COLUMN IF NOT EXISTS phone_verified BOOLEAN NOT NULL DEFAULT FALSE;
CREATE UNIQUE INDEX IF NOT EXISTS customers_verified_phone_unique
  ON customers(phone_e164) WHERE phone_verified = TRUE;
