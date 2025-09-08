
// // src/tests/bookings.test.ts
// import { bookingsRouter } from '~/server/api/routers/bookings';
// import { db } from '~/server/db';
// import crypto from 'crypto';

// jest.mock('~/server/db', () => ({
//   db: {
//     transaction: jest.fn(async (callback) => callback(db)),
//     select: jest.fn(() => ({
//       from: jest.fn(() => ({
//         where: jest.fn(() => ({
//           for: jest.fn(() => ({
//             limit: jest.fn(async () => [{ id: 'slot1', date: new Date(), startTime: new Date(), isBooked: false }])
//           })),
//           limit: jest.fn(async () => [{ id: 'user1' }])
//         }))
//       }))
//     })),
//     insert: jest.fn(() => ({
//       values: jest.fn(() => ({
//         returning: jest.fn(async () => 'inserted')
//       }))
//     })),
//     update: jest.fn(() => ({
//       set: jest.fn(() => ({
//         where: jest.fn(() => ({
//           returning: jest.fn(async () => 'updated')
//         }))
//       }))
//     }))
//   }
// }));

// jest.mock('crypto', () => ({
//   randomUUID: jest.fn(() => 'mocked-uuid')
// }));


// describe('createBooking endpoint', () => {
//   it('creates a booking successfully', async () => {
//     const caller = bookingsRouter.createCaller({});
//     const result = await caller.createBooking({
//       date: new Date(),
//       time: '10:00 AM',
//       userId: 'user1'
//     });
//     expect(result).toBe('Booking created successfully');
//   });

//   it('throws error if slot not found', async () => {
//     (db.select().from().where().for().limit as jest.Mock).mockResolvedValueOnce([]);
//     const caller = bookingsRouter.createCaller({});
//     await expect(
//       caller.createBooking({ date: new Date(), time: '10:00 AM', userId: 'user1' })
//     ).rejects.toThrow('Slot not found for the selected date and time');
//   });

//   it('throws error if slot is already booked', async () => {
//     (db.select().from().where().for().limit as jest.Mock).mockResolvedValueOnce([{ id: 'slot1', isBooked: true }]);
//     const caller = bookingsRouter.createCaller({});
//     await expect(
//       caller.createBooking({ date: new Date(), time: '10:00 AM', userId: 'user1' })
//     ).rejects.toThrow('Slot is already booked');
//   });

//   it('throws error if user not found', async () => {
//     (db.select().from().where().limit as jest.Mock).mockResolvedValueOnce([]);
//     const caller = bookingsRouter.createCaller({});
//     await expect(
//       caller.createBooking({ date: new Date(), time: '10:00 AM', userId: 'nonexistent-user' })
//     ).rejects.toThrow('There is no such user');
//   });
// });