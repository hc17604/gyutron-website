-- IDs refer to the trusted product library; the first item is the main image.
ALTER TABLE catalog_drafts ADD COLUMN media_ids TEXT NOT NULL DEFAULT '[]'
 CHECK(CASE WHEN json_valid(media_ids) THEN json_type(media_ids)='array' AND json_array_length(media_ids)<=6 ELSE 0 END);
