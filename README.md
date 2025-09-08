# Qpioneers Booking System

This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app`.

## Tech Stack

| Framework | Purpose |
| --------- | ------- |
| Next.js | Full-Stack framework |
| NextAuth.js | Authentication handling|
| PostgreSQL | Database |
| Drizzle | ORM to handle database operations|
| Tailwind CSS | Styling the UI |
| tRPC | Writing procedures instead of REST endpoints

If you are not familiar with the different technologies used in this project, please refer to the respective docs.

- [T3 Stack](https://create.t3.gg/)
- [Next.js](https://nextjs.org)
- [NextAuth.js](https://next-auth.js.org)
- [Prisma](https://prisma.io)
- [Drizzle](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC](https://trpc.io)

One important remark here is that this app uses Next.js App Routing rather than Page Routing. Therefore, there is no pages directory in the project as you may expect. Instead, there is an app directory which serves the same purpose as a pages directory. This decision was taken after multiple tries to get the app working with the pages router, but unfourtunately, there was no luck in that and time was limited.

## What is this?

Qpioneers booking system is an attempt for solving the Qpioneers assesment test. It is a single page app designed according to the provided figma link with a small amount of changes. In this app, users can read some information about the counselor they seek to book an appointment with. Then, they can select a date from a calender view provided to them. After selecting a date, they can choose a suitable time slot to book a meeting with the counselor.

Users can freely view the available time slots and booking sessions, but they cannot book a session until they have signed in either with Google or by entering their email address and accessing the link sent to their emails.

## How to run it?

There are two guides that contain the necessary steps for running this app locally

1) [Database Setup Guide](./Database-Setup.md)
2) [Setup Instructions](./SetUp-Instructions.md)

Please follow these guides in the specified order. Set up the database first then read the set up instruction to get the app up and running.

## Learn More

For information about the available endpoints please refer to the [API Documentation](./API-Documentation.md) provided in this project.

You can also contact me via [LinkedIn](https://tr.linkedin.com/in/saleh-alshurafa?trk=public_post_feed-actor-name) or email me at saleh.alshurafa01@gmail.com for other information about the app and project.
