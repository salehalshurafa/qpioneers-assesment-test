# API Documentation

In this app, we are using tRPC which makes dealing with APIs different from traditional frameworks. We do not need to make HTTP requests on our own, we can use functions that we write in the server folder inside the frontend instead.

There are three endpoints devveloped in this app. We will discuss them one by one after this.


| Function | Endpoint |
| -------- | --------- | 
| getSlots | /api/trpc/slots.getSlots |
| populateSeptemberSlots | /api/trpc/slots.populateSeptemberSlots|
| createBooking | /api/trpc/bookings.createBookings

There are other endpoints responsible for authenticating a user, signing out a user, creating a user in the database, managing verification tokens for signing in users, and handling sessions. Those are implemented and handled automatically by NextAuth and did not require any interventions from me. Therefore, I will not go over them. I will only discuss the ones I wrote myself as I am fully aware of how they are implemented and how they work.


## getSlots
#### Path
/api/trpc/slots.getSlots
#### Parameters
It takes a date object
#### Restrictions
There are no restrictions on using this endpoint. It can be used even by unauthenticated users.
#### Functionaliy
Searches for all slots available at the given date.
#### Output
The endpoint returns all time slots for the given date that are not already booked and whose starting time has not yet arrived.

## populateSeptemberSlots
#### Path
/api/trpc/slots.populateSeptemberSlots
#### Parameters
Does not take any parameters
#### Restrictions
This endpoint can only be used by authenticated users.
#### Functionality
Fills the database with time slots for the entire month of September. Each day gets a time slot from 9 AM to 4 PM (UTC+3 time).
#### Output
An object that contains a message indicating success of the operation.

## createBooking
#### Path
/api/trpc/bookings.createBooking
#### Parameters
It takes a date object corresponding to the date of the selected booking, a string corresponding to the time of the selected booking in the following form (10:00 AM for a booking at 10 in the morning), and a string corresponding to the ID of the user making the request.
#### Restrictions
This endpoint can only be executed by authenticated users.
#### Functionality
Creates a booking at the given date and time for the given user.
#### Output
A string literal that indicates the success of the process. In case of an error such as not finding a time slot with such date and time, the slot being already booked, or not finding the specified user, an error is thrown.