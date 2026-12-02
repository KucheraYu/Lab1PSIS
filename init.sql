CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  category VARCHAR(50) NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL
);

INSERT INTO items (category, title, description) VALUES
  ('Геометрія', 'Листочок з паличок', 'Скласти гілку та листочки заданої довжини'),
  ('Геометрія', 'Квіточка', 'Побудувати стебло, пелюстки та листя'),
  ('Логіка', 'Ребус числа', 'Розшифрувати числові підказки на картці'),
  ('Логіка', 'Головоломка', 'Переставити елементи за правилом')
ON CONFLICT DO NOTHING;