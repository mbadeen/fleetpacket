CREATE TABLE share_link_assets (
    share_link_id UUID NOT NULL REFERENCES share_links(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    PRIMARY KEY (share_link_id, asset_id)
);
