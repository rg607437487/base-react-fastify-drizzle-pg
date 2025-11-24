ALTER TABLE "customer" ADD CONSTRAINT "customer_name_unique" UNIQUE("name");
ALTER TABLE "product" ADD CONSTRAINT "product_name_unique" UNIQUE("name");