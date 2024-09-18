const allure = require('allure-commandline')
const fsextra = require('fs-extra')
const path = require('path')
const fs = require('fs')
const commands = require('./test/helpers/customcommands.js')
const pactum = require('pactum');
// const { clear } = require('console');
const request = pactum.request;
// const response = pactum.response;
require('dotenv').config()
import data from "./test/utility/appData"

const folderPaths = ['./Reports/downloads', './Reports/screenshots', './allure-report', './allure-results', './projDocs/flrQuote', './projDocs/cwQuote', './logs']

let baseUrl = 'https://qa.homedesignsystems.com/';
let v2apiEndPoint = 'https://HDSAPI-QA.interiorlogicgroup.com/hds/api/v2/';

const appUrl = new data().getUrl()

baseUrl = appUrl.hdsBaseUrl;
v2apiEndPoint = appUrl.apiBaseUrl;

commands.consoleLog("HDS-url: " + baseUrl + " | API-url: " + v2apiEndPoint)

global.downloadDir = path.join(__dirname, './Reports/downloads')

// console.log('TEST_BROWSER is '+process.env.TEST_BROWSER)
// console.log('SUITE_NAME is '+process.env.SUITE_NAME)
// console.log('TEST_ENVIRONMENT is '+process.env.TEST_ENVIRONMENT)
// console.log('ENVIRONMENT IS '+process.env['env'])

let browserService = 'geckodriver';
let baseUrlapi = 'https://api-uat.homedesignsystems.com/';

let testBrowser = 'firefox';  //  firefox  | chrome
if (testBrowser === 'firefox') {
    browserService = 'geckodriver'
} else {
    browserService = 'chromedriver'
}
exports.config = {
    //runner: 'local',
    specs: [
        './test/features/**/**/*.feature'
    ],
    exclude: [
        // 'path/to/excluded/files'
    ],
    maxInstances: 3,  // wdio will spawn 9 processes:  3 times (browser cababilities instannces)
    logLevel: 'error',  /// Options: trace | debug | info | warn | error | silent
    outputDir: path.join(__dirname, './logs'),
    bail: 0,
    baseUrl: baseUrl,
    v2apiEndPoint: v2apiEndPoint,
    waitforTimeout: 90000,
    connectionRetryTimeout: 30000,
    connectionRetryCount: 1,
    //version: 'latest',  // browser version
    //services:u [browserService, 'shared-store']
    services: [
        'shared-store',
        // [RerunService, {
        //     rerunDataDir: './test/rerun',
        //     rerunScriptPath: './test/rerun.sh',
        //     ignoredTags: ['@known_bug'],
        //     commandPrefix: "VARIABLE=true"
        // }],

        // ['selenium-standalone', { drivers: { firefox: '0.30.0', chrome: true, chromiumedge: 'latest' } }]
        // ['chromedriver', {
        //     logFileName: 'wdio-chromedriver.log', // default
        //     outputDir: 'logs/driver-logs', // overwrites the config.outputDir
        //     args: ['--silent']
        // }]

    ],
    capabilities: [
        {
            browserName: 'chrome',
            maxInstances: 3,
            //    port: 5555,   // when selenium standalone service used
            acceptInsecureCerts: true,
            'goog:chromeOptions': {
                prefs: {
                    'directory_upgrade': true,
                    'prompt_for_download': false,
                    'download.default_directory': global.downloadDir
                },
                //args: ['--headless', '--no-sandbox', '--start-maximized', '--window-size=1920,1080'],

                args: [
                    '--disable-infobars',
                    '--window-size=1920,1080',
                    '--headless',
                    '--no-sandbox',
                    '--disable-gpu',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                ],
                //binary: ""
            }
        }
        // {
        //     browserName: 'firefox',
        //     maxInstances: 6,
        //     acceptInsecureCerts: true,
        //     "moz:firefoxOptions": {
        //         prefs: {
        //             'directory_upgrade': true,
        //             'prompt_for_download': false,
        //             'download.default_directory': global.downloadDir
        //         },
        //         "binary": "C:\\Program Files\\Mozilla Firefox\\firefox.exe",   /// for AutomationAgent Pipeline
        //         //"binary": "C:\\Users\\TVir\\AppData\\Local\\Mozilla Firefox\\firefox.exe",
        //         args: [
        //             '--start-maximized',
        //             '--disable-infobars',
        //             '--window-size=1920,1080',
        //             //'--headless',
        //             '--no-sandbox',
        //             '--disable-gpu',
        //             '--disable-setuid-sandbox',
        //             '--disable-dev-shm-usage',
        //         ],
        //     }
        // },
        // {
        //     browserName: 'MicrosoftEdge',
        //     maxInstances: 6,
        //     acceptInsecureCerts: true,
        //     "ms:edgeOptions": {
        //         prefs: {
        //             'directory_upgrade': true,
        //             'prompt_for_download': false,
        //             'download.default_directory': global.downloadDir
        //         },
        //         args: [
        //             '--disable-infobars',
        //             '--window-size=  1920,1080',  //1800, 2000
        //             '--start-maximized',
        //             // '--headless',
        //             '--no-sandbox',
        //             '--disable-gpu',
        //             '--disable-setuid-sandbox',
        //             '--disable-dev-shm-usage',
        //         ],
        //     }
        // }
    ],

    framework: 'cucumber',
    reporters: [
        ['junit', {
            outputDir: './Reports/testReports',
            outputFileFormat: function (options) { // optional
                return `TEST-${options.cid}.${options.capabilities.browserName}.xml`
            }
        }],
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],
    cucumberOpts: {
        // <string[]> (file/dir) require files before executing features
        require: ['./test/stepDefs/**/*.js'],
        // <boolean> show full backtrace for errors
        backtrace: false,
        // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
        requireModule: ['@babel/register'],
        // <boolean> invoke formatters without executing steps
        dryRun: false,
        // <boolean> abort the run on first failure
        failFast: false,
        // <string[]> (type[:path]) specify the output format, optionally supply PATH to redirect formatter output (repeatable)
        format: ['pretty'],
        // <boolean> hide step definition snippets for pending steps
        snippets: true,
        // <boolean> hide source uris
        source: true,
        // <string[]> (name) specify the profile to use
        profile: [],
        // <boolean> fail if there are any undefined or pending steps
        strict: false,
        // <string> (expression) only execute the features or scenarios with tags matching the expression
        tagExpression: '',
        // <number> timeout for step definitions
        timeout: 120000, // 60000 * 5
        // <boolean> Enable this config to treat undefined definitions as warnings.
        ignoreUndefinedDefinitions: false
    },

    //
    // =====
    // Hooks
    // =====
    // WebdriverIO provides several hooks you can use to interfere with the test process in order to enhance
    // it and to build services around it. You can either apply a single function or an array of
    // methods to it. If one of them returns with a promise, WebdriverIO will wait until that promise got
    // resolved to continue.
    /**
     * Gets executed once before all workers get launched.
     * @param {Object} config wdio configuration object
     * @param {Array.<Object>} capabilities list of capabilities details
     */
    onPrepare: async function (config, capabilities) {
        // fs.readdir(directory, (err, files) => {
        //     if (err) throw err;

        //     for (const file of files) {
        //       fs.unlink(path.join(directory, file), err => {
        //         if (err) throw err;
        //       });
        //     }
        //   });      

        // make sure download directory exists
        if (!fs.existsSync(downloadDir)) {
            // if it doesn't exist, create it
            fs.mkdirSync(downloadDir);
        }

        folderPaths.forEach(path => {
            fsextra.emptyDir(path, err => {
                //console.log(err)
            })
        })
    },
    /**
     * Gets executed before a worker process is spawned and can be used to initialise specific service
     * for that worker as well as modify runtime environments in an async fashion.
     * @param  {String} cid      capability id (e.g 0-0)
     * @param  {[type]} caps     object containing capabilities for session that will be spawn in the worker
     * @param  {[type]} specs    specs to be run in the worker process
     * @param  {[type]} args     object that will be merged with the main configuration once worker is initialised
     * @param  {[type]} execArgv list of string arguments passed to the worker process
     */
    // onWorkerStart: function (cid, caps, specs, args, execArgv) {
    // },
    /**
     * Gets executed just before initialising the webdriver session and test framework. It allows you
     * to manipulate configurations depending on the capability or spec.
     * @param {Object} config wdio configuration object
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {Array.<String>} specs List of spec file paths that are to be run
     */
    // beforeSession: function (config, capabilities, specs) {
    // },
    /**
     * Gets executed before test execution begins. At this point you can access to all global
     * variables like `browser`. It is the perfect place to define custom commands.
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {Array.<String>} specs        List of spec file paths that are to be run
     * @param {Object}         browser      instance of created browser/device session
     */
    before: function (capabilities, specs) {
        Object.keys(commands).forEach(key => {
            browser.addCommand(key, commands[key]);
        })
    },
    /**
     * Runs before a WebdriverIO command gets executed.
     * @param {String} commandName hook command name
     * @param {Array} args arguments that command would receive
     */
    // beforeCommand: function (commandName, args) {
    // },
    /**
     ***********************************************
     ************** Cucumber Hooks *****************
     ***********************************************
     * Runs before a Cucumber Feature.
     * @param {String}                   uri      path to feature file
     * @param {GherkinDocument.IFeature} feature  Cucumber feature object
     */
    // beforeFeature: function (uri, feature) {
    // },
    /**
     *
     * Runs before a Cucumber Scenario.
     * @param {ITestCaseHookParameter} world world object containing information on pickle and test step
     */
    beforeScenario: async function (scenario) {
        //await browser.maximizeWindow();
        request.setBaseUrl(baseUrlapi);
        request.setDefaultTimeout(20000);
    },
    /**
     *
     * Runs before a Cucumber Step.
     * @param {Pickle.IPickleStep} step     step data
     * @param {IPickle}            scenario scenario pickle
     */
    // beforeStep: function (step, scenario) {
    // },
    /**
     *
     * Runs after a Cucumber Step.
     * @param {Pickle.IPickleStep} step     step data
     * @param {IPickle}            scenario scenario pickle
     * @param {Object}             result   results object containing scenario results
     * @param {boolean}            result.passed   true if scenario has passed
     * @param {string}             result.error    error stack if scenario failed
     * @param {number}             result.duration duration of scenario in milliseconds
     */

    // ###############################          ##################################################

    // afterStep: async function (step, scenario, result) {
    //     await browser.pause(3000)
    // },

    /**
     *
     * Runs before a Cucumber Scenario.
     * @param {ITestCaseHookParameter} world  world object containing information on pickle and test step
     * @param {Object}                 result results object containing scenario results
     * @param {boolean}                result.passed   true if scenario has passed
     * @param {string}                 result.error    error stack if scenario failed
     * @param {number}                 result.duration duration of scenario in milliseconds
     */
    // afterScenario: function (world, result) {
    //     //browser.pause(100)
    //  },
    /**
     *
     * Runs after a Cucumber Feature.
     * @param {String}                   uri      path to feature file
     * @param {GherkinDocument.IFeature} feature  Cucumber feature object
     */
    // afterFeature: function (uri, feature) {
    // },

    /**
     * Runs after a WebdriverIO command gets executed
     * @param {String} commandName hook command name
     * @param {Array} args arguments that command would receive
     * @param {Number} result 0 - command success, 1 - command error
     * @param {Object} error error object if any
     */
    // afterCommand: function (commandName, args, result, error) {
    // },
    /**
     * Gets executed after all tests are done. You still have access to all global variables from
     * the test.
     * @param {Number} result 0 - test pass, 1 - test fail
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {Array.<String>} specs List of spec file paths that ran
      */
    after: function (result, capabilities, specs) {
        console.log("--AFTER-hook--")
        commands.closeBrowser()
    },
    /**
     * Gets executed right after terminating the webdriver session.
     * @param {Object} config wdio configuration object
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {Array.<String>} specs List of spec file paths that ran
     */
    // afterSession: function (config, capabilities, specs) {
    // },
    /**
     * Gets executed after all workers got shut down and the process is about to exit. An error
     * thrown in the onComplete hook will result in the test run failing.
     * @param {Object} exitCode 0 - success, 1 - fail
     * @param {Object} config wdio configuration object
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {<Object>} results object containing test results
     */
    // onComplete: function(exitCode, config, capabilities, results) {
    // },
    onComplete: async function (exitCode, config, capabilities, results) {
        try {
            const reportError = new Error('Could not generate Allure report')
            const generation = allure(['generate', 'allure-results', '--clean'])
            return new Promise((resolve, reject) => {
                const generationTimeout = setTimeout(() =>
                    reject(reportError),
                    5000)

                generation.on('exit', function (exitCode) {
                    clearTimeout(generationTimeout)

                    if (exitCode !== 0) {
                        return reject(reportError)
                    }

                    console.log('Allure report successfully generated')
                    resolve()
                })
            })
        } catch (err) {
            console.log(err)
        }
    }
    /**
    * Gets executed when a refresh happens.
    * @param {String} oldSessionId session ID of the old session
    * @param {String} newSessionId session ID of the new session
    */
    //onReload: function(oldSessionId, newSessionId) {
    //}
}
