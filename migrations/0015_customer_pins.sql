-- The owner secret and named staff share the same authenticated principal namespace.
CREATE TABLE IF NOT EXISTS crm_customer_pins (
  owner_id TEXT NOT NULL,
  customer_id TEXT NOT NULL REFERENCES crm_customers(public_id) ON DELETE CASCADE,
  PRIMARY KEY (owner_id, customer_id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS idx_crm_customer_pins_customer ON crm_customer_pins(customer_id);
