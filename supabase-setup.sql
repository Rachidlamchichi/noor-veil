-- ============================================
-- NOOR VEIL - ESTRUCTURA DE BASE DE DATOS MEJORADA
-- ============================================
-- Ejecuta este SQL en Supabase SQL Editor
-- Dashboard → SQL Editor → New Query → Pega esto → Run

-- Limpieza: Elimina tablas duplicadas/viejas
DROP TABLE IF EXISTS product CASCADE;
DROP TABLE IF EXISTS category CASCADE;
DROP TABLE IF EXISTS todos CASCADE;


-- 1. TABLA CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  image_url text,
  created_at timestamptz DEFAULT now()
);


-- 2. TABLA PRODUCTS
CREATE TABLE IF NOT EXISTS products (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  compare_at_price numeric(10,2),
  images text[] DEFAULT '{}',
  category_id bigint REFERENCES categories(id) ON DELETE SET NULL,
  sizes text[] DEFAULT '{}',
  colors text[] DEFAULT '{}',
  stock int NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active bool DEFAULT true,
  featured bool DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);


-- 3. TABLA PROFILES (extensión de auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);


-- 4. TABLA ADDRESSES
CREATE TABLE IF NOT EXISTS addresses (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text NOT NULL,
  street text NOT NULL,
  city text NOT NULL,
  state text,
  postal_code text NOT NULL,
  country text NOT NULL DEFAULT 'España',
  is_default bool DEFAULT false,
  created_at timestamptz DEFAULT now()
);


-- 5. TABLA ORDERS
CREATE TABLE IF NOT EXISTS orders (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  order_number text UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  email text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  subtotal numeric(10,2) NOT NULL,
  shipping_cost numeric(10,2) DEFAULT 0,
  total numeric(10,2) NOT NULL,
  shipping_address_id bigint REFERENCES addresses(id),
  stripe_payment_id text,
  stripe_payment_status text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);


-- 6. TABLA ORDER_ITEMS
CREATE TABLE IF NOT EXISTS order_items (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  order_id bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id bigint REFERENCES products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_image text,
  quantity int NOT NULL CHECK (quantity > 0),
  size text,
  color text,
  price numeric(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);


-- 7. ÍNDICES para mejor performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_addresses_user ON addresses(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);


-- 8. FUNCIONES útiles
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- Triggers para updated_at
DROP TRIGGER IF EXISTS products_updated_at ON products;
CREATE TRIGGER products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


DROP TRIGGER IF EXISTS profiles_updated_at ON profiles;
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


DROP TRIGGER IF EXISTS orders_updated_at ON orders;
CREATE TRIGGER orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- 9. HABILITAR RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;


-- 10. POLÍTICAS DE SEGURIDAD


-- Categories: Todos leen, nadie escribe (solo admin vía service_role)
CREATE POLICY "Anyone can view categories" ON categories FOR SELECT USING (true);


-- Products: Todos leen productos activos
CREATE POLICY "Anyone can view active products" ON products 
  FOR SELECT USING (is_active = true OR auth.role() = 'authenticated');


-- Profiles: Usuarios ven/editan solo su perfil
CREATE POLICY "Users view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);


-- Addresses: Usuarios gestionan solo sus direcciones
CREATE POLICY "Users view own addresses" ON addresses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own addresses" ON addresses FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own addresses" ON addresses FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own addresses" ON addresses FOR DELETE USING (auth.uid() = user_id);


-- Orders: Usuarios ven solo sus pedidos
CREATE POLICY "Users view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);


-- Order_items: Usuarios ven items de sus pedidos
CREATE POLICY "Users view own order items" ON order_items 
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );


-- 11. DATOS INICIALES
INSERT INTO categories (name, slug, description) VALUES
  ('Abayas', 'abayas', 'Abayas elegantes y modernas'),
  ('Hijabs', 'hijabs', 'Hijabs de alta calidad'),
  ('Vestidos', 'vestidos', 'Vestidos modestos'),
  ('Túnicas', 'tunicas', 'Túnicas cómodas'),
  ('Accesorios', 'accesorios', 'Complementos y accesorios')
ON CONFLICT (slug) DO NOTHING;


-- ============================================
-- ✅ SETUP COMPLETO
-- ============================================
-- Ahora tienes:
-- ✅ 6 tablas creadas con schema mejorado
-- ✅ Relaciones con auth.users de Supabase
-- ✅ Índices optimizados
-- ✅ Triggers automáticos para updated_at
-- ✅ RLS habilitado con políticas de seguridad
-- ✅ 5 categorías iniciales
-- ✅ Validaciones y constraints
