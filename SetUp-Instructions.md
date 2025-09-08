# Set Up Instructions

In this document, we go over how you can set up the Qpioneers Booking System so that it is ready for use. There are two simple steps to make it work.

1) Install all node modules.
2) Push the schemas to the PostgreSQL database.
3) Run the app.

⚠️ NOTE: Up till this point, it is expected that you have already set up the database and that the database is already running on a docker container. You cannot perform the steps above without first running the database. You can refer to [Database Setup Guide](./Database-Setup.md) to check how that is done.

### 1 - Install all node modules

This is a very simple step. All we need to do is to call the command below in the terminal. Make sure that you are at the project folder when you do this. That folder is where your package.json and package-lock.json are located. You can replace npm with your desired package manager (ex: pnpm, yarn).
```
npm install
```

### 2 - Push the schemas to the PostgreSQL database

Again, please make sure you have the database running already before attempting this step. Otherwise, it will fail.

You can carry put this step by calling the following command at your project folder. You can replace npm with your desired package manager (ex: pnpm, yarn).
```
npm run db:push
```

### 3 - Run the app
Again, please make sure you have the database running already before attempting this step. Otherwise, it will fail.

Call the following command at your project folder

```
npm run dev
```

At this point, your app should be running on localhost:3000.
