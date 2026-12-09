CREATE TABLE alert_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    compliance_record_id UUID NOT NULL REFERENCES compliance_records(id) ON DELETE CASCADE,
    alert_threshold VARCHAR(32) NOT NULL,
    channel VARCHAR(16) NOT NULL,
    sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (compliance_record_id, alert_threshold, channel)
);
