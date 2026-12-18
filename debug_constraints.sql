SELECT conname, pg_get_constraintdef(oid) 
FROM pg_constraint 
WHERE conrelid = 'flyer_requests'::regclass;

SELECT * FROM pg_policies WHERE tablename = 'flyer_requests';
