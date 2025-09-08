# System Testing

We were required to perform three types of tests

- unit tests
- integration tests
- E2E tests

I could not perform the first 2 as I kept running into error form node modules whenever I tried jest or vitest. For E2E, I tried using playwright but I got the same error from node_modules of next-auth package. I attempted to fix the file and remove the errors, but by doing so, the API stopped working. Due to the stalemate I was in and may lack of experience in testing with these tools, I could not proceed with them.

However, I could perform a E2E test using python Selenium with which I have a lot of experience.

## E2E w/ Selenium

First, we must download selenium by using pip
```
pip install selenium
```

For the testing script to work, you need a chrome driver. You can download one from [here](https://github.com/dreamshao/chromedriver/tree/main). Make sure you download a driver compatible with your chrome browser version.

After downloading it, head to the src/tests/seleinumTesting.py file in the project and put the path to the driver in this line
```
service = Service("PATH/TO/DRIVER")
```

Next, we need to use Chrome Debugger so that we can open a page with a profile of ours and use it in Selenium. If we do not do this, then the script will not be able to book a session, it will try and be asked to log in and it cannot log in without a chrome page open with a profile. To use the chrome debugger, go to the cmd.exe (or the equivalent in other OS) and put this command:

```
"PATH/TO/CHROME BROWSER" --remote-debugging-port=9222 --user-data-dir="C:chrome-profile" --lang=en-US

```

After that, the script should run without issues insha'Allah.