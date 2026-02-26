CREATE OR REPLACE FUNCTION update_auction_status()
RETURNS VOID AS $$
BEGIN
    UPDATE auctions
    SET status = 'ACTIVE'
    WHERE status = 'UPCOMING'
      AND start_time <= NOW();

    UPDATE auctions
    SET status = 'COMPLETED'
    WHERE status = 'ACTIVE'
      AND end_time <= NOW();
END;
$$ LANGUAGE plpgsql;