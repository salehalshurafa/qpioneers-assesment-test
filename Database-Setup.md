# Database Setup Guide

In this guide, we explore how to start the database to get it running on your device. 

## Tools to Install

For the database, this app runs a PostgreSQL database on a docker container. Therefore, you need to install the following tools before proceeding with the next steps:

- [Docker Desktop](https://docs.docker.com/get-started/introduction/get-docker-desktop/)
- [Podman](https://podman.io/docs/installation)

If you are on a windows device, you should also install:
- [WSL (Windows Subsystem for Linux)](https://learn.microsoft.com/en-us/windows/wsl/install)

Make sure you are using the Ubuntu distribution, which should be the default one anyways.


## Run the start-datahase.sh script

After installing all the tools, the start-database.sh script should be ran and it will handle creating and starting the docker container for us. This script comes by default when a T3 app project is created. You can find the script [here](./start-database.sh). Please open up Docker Desktop and make sure that the docker engine is running before running the script. You can check of the engine is running by looking at the bottom right corner of docker desktop, it tells there if it is running or not.

![alt text](docker-running-corner.png)

### How to run it on Linux and Mac
Open the terminal and run the command below. You may need admin priviliges, but probaby not. Make sure you are at the location of the script when you try to run it.
```
./start-database.sh
```

### How to run it on Windows
Open the command prompt app (cmd) or the powershell, and access WSL. The script will run on WSL.

To open WSL, simple type in the following command
```
wsl
```

If it worked, your cmd or powershell the working directory should change to something Linux like. 

How it looks in powershell
```
PS C:\Users\USERNAME>
```

How it looks after
```
USERNAME@DEVICENAME:~$
```

After WSL is successfully open, go to where the script is located. If the script is inside a folder in the C: disk then you should first go to the /mnt/c directory and the nbegin looking as if you are in your windows file system. If the script is inside a folder in the D: disk, go to /mnt/d

```
USERNAME@DEVICENAME:~$ cd /mnt/c
```

Once you are in the project directory, you can run the script by typing the following command
```
USERNAME@DEVICENAME:/mnt/d/project_directory$ ./start-database.sh
```

After this is done, you should have a docker container running with the database running on it. You can check from the Docker Desktop app by going to the container section. You should see a container with the name qpioneers-postgres with a green dot to its right.