const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const books = [
  {
    id: 1,
    title: 'Чистий код',
    author: 'Роберт Мартін',
    category: 'Програмування',
    description: 'Посібник з написання зрозумілого, модульного та підтримуваного програмного коду. Містить реальні приклади рефакторингу та принципи проєктування.',
    pages: 464,
    price: 650,
    year: 2021
  },
  {
    id: 2,
    title: 'Грокаємо алгоритми',
    author: 'Адітья Бхаргава',
    category: 'Алгоритми',
    description: 'Ілюстрований довідник для програмістів з базових структур даних, бінарного пошуку, рекурсії, хеш-таблиць та алгоритмів на графах.',
    pages: 288,
    price: 480,
    year: 2022
  },
  {
    id: 3,
    title: 'Архітектура комп’ютера',
    author: 'Ендрю Таненбаум',
    category: 'Інженерія',
    description: 'Класичне видання про будову процесорів, організацію пам’яті, мікроархітектуру, рівень цифрової логіки та паралельні обчислення.',
    pages: 816,
    price: 920,
    year: 2020
  },
  {
    id: 4,
    title: 'Чиста архітектура',
    author: 'Роберт Мартін',
    category: 'Програмування',
    description: 'Фундаментальні правила проєктування програмного забезпечення, SOLID-принципи та побудова незалежних від фреймворків систем.',
    pages: 352,
    price: 590,
    year: 2021
  },
  {
    id: 5,
    title: 'Сучасні операційні системи',
    author: 'Ендрю Таненбаум',
    category: 'Інженерія',
    description: 'Детальний розбір процесів, потоків, управління пам’яттю, файлових систем та безпеки сучасних ОС.',
    pages: 1120,
    price: 1050,
    year: 2023
  },
  {
    id: 6,
    title: 'Алгоритми: побудова та аналіз',
    author: 'Томас Кормен',
    category: 'Алгоритми',
    description: 'Академічний стандарт вивчення складності алгоритмів, динамічного програмування та жадібних алгоритмів.',
    pages: 1312,
    price: 1250,
    year: 2022
  }
];

app.get('/api/books', (req, res) => {
  const { category, author, maxPrice } = req.query;

  let result = [...books];

  if (category && category !== 'all') {
    result = result.filter((b) => b.category === category);
  }

  if (author && author !== 'all') {
    result = result.filter((b) => b.author === author);
  }

  if (maxPrice) {
    result = result.filter((b) => b.price <= Number(maxPrice));
  }

  setTimeout(() => {
    res.json(result);
  }, 500);
});

app.get('/api/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  setTimeout(() => {
    res.json(book);
  }, 300);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});