import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Movie from '../domain/Movie';

test('new card should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

describe('Cart methods', () => {
  const book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  const album = new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900);
  const movie = new Movie(1011, 'Властелин колец', 'poster.jpg', 2001, 'Новая Зеландия', 178, 1200);

  test('add adds item', () => {
    const cart = new Cart();
    cart.add(book);
    expect(cart.items).toEqual([book]);
  });

  test('getTotalPrice без скидки', () => {
    const cart = new Cart();
    cart.add(book);
    cart.add(album);
    expect(cart.getTotalPrice()).toBe(2900);
  });

  test('getTotalPriceWithDiscount со скидкой 10%', () => {
    const cart = new Cart();
    cart.add(book);
    cart.add(album);
    expect(cart.getTotalPriceWithDiscount(0.1)).toBe(2610);
  });

  test('removeById удаляет элемент по id', () => {
    const cart = new Cart();
    cart.add(book);
    cart.add(album);
    cart.add(movie);
    cart.removeById(1008);
    expect(cart.items).toEqual([book, movie]);
  });

  test('removeById ничего не делает, если id не найден', () => {
    const cart = new Cart();
    cart.add(book);
    cart.removeById(9999);
    expect(cart.items).toEqual([book]);
  });
});
