-- Blank terms stay unknown on existing drafts. The order quantity is expressed in sales units.
ALTER TABLE catalog_drafts ADD COLUMN sales_unit TEXT
 CHECK(sales_unit IS NULL OR sales_unit IN ('piece','set','pair','box','pack','meter','roll','kg'));
ALTER TABLE catalog_drafts ADD COLUMN min_order_qty INTEGER
 CHECK(min_order_qty IS NULL OR (sales_unit IS NOT NULL AND typeof(min_order_qty)='integer' AND min_order_qty BETWEEN 1 AND 1000000));
ALTER TABLE catalog_drafts ADD COLUMN lead_time_days INTEGER
 CHECK(lead_time_days IS NULL OR (typeof(lead_time_days)='integer' AND lead_time_days BETWEEN 0 AND 3650));
