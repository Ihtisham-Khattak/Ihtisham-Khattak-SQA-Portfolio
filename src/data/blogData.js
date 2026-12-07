// All blog content: the listing page and the article page read only from here.
// `body` is a list of blocks: { type: "p" | "h2" | "list" | "quote" | "code" }.
// Posts are listed newest first; the listing page paginates this array in order.

export const BLOG_CATEGORIES = [
  "Software Quality Assurance",
  "Test Automation",
  "API Testing",
  "AI and LLM Testing",
  "Agentic AI and MCP Testing",
  "Application Security Testing",
  "Performance Testing",
  "DevOps and CI/CD",
];

export const blogPosts = [
  {
    slug: "the-account-that-belonged-to-yesterdays-test",
    title: "The account that belonged to yesterday's test",
    excerpt:
      "A test can pass with the right steps and still inspect the wrong user's data. Isolated test accounts make that kind of false confidence much harder to miss.",
    category: "Software Quality Assurance",
    date: "2026-12-02",
    lastModified: "2026-12-02",
    readTime: 6,
    tags: ["Test Data", "Isolation", "Regression Testing"],
    takeaways: [
      "Give each test a clear owner for the records it creates, changes and removes.",
      "Use unique identifiers and assert the account context before checking the result.",
      "Treat cleanup failures as test failures; leftover state is a defect in the test system.",
    ],
    body: [
      {
        type: "p",
        text: "The checkout test was green, but the order it had just created was missing from the account under test. It was sitting in a different account, left behind by a run from the previous day. The test had found an order with the right total and stopped there.",
      },
      {
        type: "h2",
        text: "Make ownership part of the test",
      },
      {
        type: "p",
        text: "Shared test accounts are convenient until two runs overlap, or one run leaves a record behind. Then a test can satisfy its assertion using data it never created. The fix is to make ownership explicit: create or identify the account for the test, record the unique order identifier, and follow that identifier through the assertion.",
      },
      {
        type: "list",
        items: [
          "Use a unique email, reference or correlation ID for each run.",
          "Check that the signed-in account matches the one the test prepared.",
          "Assert on the record created in this run, not the first matching record.",
          "Clean up test-owned data, and fail visibly if cleanup does not complete.",
        ],
      },
      {
        type: "h2",
        text: "Prove the test can see the wrong state",
      },
      {
        type: "p",
        text: "I like to seed a similar-looking record under a second account when checking this path. If the test still passes after I make its own record unavailable, the assertion is too broad. That small negative check tells me more than another successful run against a clean database.",
      },
      {
        type: "quote",
        text: "A test should be able to tell its own evidence apart from yesterday's leftovers.",
      },
      {
        type: "p",
        text: "Isolating test data takes a little more setup, but it pays back in trustworthy failures. When the suite reports an order problem, I can see which run created the order, which account owned it and whether cleanup ran. The investigation starts with evidence instead of archaeology.",
      },
    ],
  },
  {
    slug: "the-bug-that-only-appeared-on-tuesdays",
    title: "The bug that only appeared on Tuesdays",
    excerpt:
      "A checkout total was wrong for a handful of customers, once a week, at the same hour. The test case was never the problem, the calendar was.",
    category: "Software Quality Assurance",
    date: "2026-11-24",
    lastModified: "2026-11-24",
    readTime: 6,
    featured: true,
    tags: ["Exploratory Testing", "Localization", "Test Design"],
    takeaways: [
      "Intermittent usually means environmental. Name the clock, locale, currency and session age as inputs, and the failure becomes reproducible.",
      "A test case that describes only what the user types is testing the request, not the conditions around it.",
      "Keep the ugly matrix regression. It found two more rounding disagreements the same afternoon.",
    ],
    body: [
      {
        type: "p",
        text: "The report was short: an order total was off by one unit of currency, for some users, sometimes. No stack trace, no failed build, no comment from the developer beyond a shrug. The kind of ticket that sits in the queue until someone decides it is haunted.",
      },
      {
        type: "p",
        text: "The first useful thing we did was stop trying to reproduce it at our desks. We had been testing at 10am, on a laptop, in one timezone. The bug lived in a different set of conditions, and every attempt to reproduce it in our conditions was an honest test of the wrong thing.",
      },
      {
        type: "h2",
        text: "Make the invisible inputs visible",
      },
      {
        type: "p",
        text: "A test case is only as good as the list of inputs it honours. Most suites describe what a user types. Very few describe the context the request is made in: the clock, the locale, the currency of the account, the device size, the session age. All of those were in play here, and none of them were written down.",
      },
      {
        type: "list",
        items: [
          "Time zone and daylight-saving state, not just the date",
          "Account currency versus display currency",
          "Locale formatting rules for separators and rounding",
          "Session age and whether a cached price was still in play",
        ],
      },
      {
        type: "p",
        text: "Once the parameters were explicit, the suite could express them, and the bug became a table row instead of a mystery. It reproduced on Tuesday because a cache expired weekly at midnight, and the stale value it returned had been formatted under the previous day's rules.",
      },
      {
        type: "quote",
        text: "If a bug is intermittent, the input you are missing is usually environmental, not random.",
      },
      {
        type: "p",
        text: "The fix took a developer twenty minutes. Finding it took a day, and most of that day was spent turning an anecdote into a reproducible case with named inputs. That ratio is normal, and it is the job.",
      },
      {
        type: "p",
        text: "The regression that followed is deliberately ugly: it runs the calculation across a matrix of zones and locales, in a loop nobody enjoys reading. It caught two more rounding disagreements in the same afternoon, in features we had considered finished.",
      },
    ],
  },
  {
    slug: "driving-a-browser-with-an-agent",
    title: "Driving a browser with an agent, and knowing when to stop",
    excerpt:
      "Playwright MCP lets an agent explore an app the way a tester would. It is genuinely useful, and it is not a replacement for a suite you can read.",
    category: "Agentic AI and MCP Testing",
    date: "2026-11-12",
    lastModified: "2026-11-12",
    readTime: 7,
    tags: ["Playwright MCP", "AI-Assisted Testing", "Automation"],
    takeaways: [
      "Agents are strongest at exploration and drafting, where the output is a candidate rather than a verdict.",
      "A test suite has to be readable and repeatable. A prompt transcript is neither, so it never ships as the test.",
      "Reduce whatever an agent finds to explicit Playwright steps with explicit assertions, then commit that.",
    ],
    body: [
      {
        type: "p",
        text: "The first time an agent clicked through a web application on its own, I expected a novelty. What I got was a competent exploratory pass: it opened the menu, tried a form with an empty field, noticed the error toast, and wrote a sentence about it. That is more than some manual passes I have reviewed.",
      },
      {
        type: "h2",
        text: "What the agent is good at",
      },
      {
        type: "p",
        text: "Exploration. An agent does not get bored and does not skip the boring region of the page. It will try the same flow with an emoji in the name field because you asked it to think about input handling. It is excellent at producing candidates: candidate bugs, candidate test steps, candidate selectors.",
      },
      {
        type: "list",
        items: [
          "Mapping an unfamiliar application before writing a single assertion",
          "Generating adversarial input ideas for a specific field",
          "Drafting the first version of a test from a described user story",
          "Summarising what it actually observed, which is often more than we noted",
        ],
      },
      {
        type: "h2",
        text: "What it must not own",
      },
      {
        type: "p",
        text: "The verdict. An agent that says a flow works has given you an observation, not a result. The value of a test suite is that a human can read it, argue with it, and trust that it fails for the same reason twice. A prompt that explores a page has none of those properties.",
      },
      {
        type: "p",
        text: "So the workflow I settled on has a hard boundary. Agents explore and draft. The output is reviewed, reduced to explicit steps, and committed as ordinary Playwright code with ordinary assertions. The agent's transcript never becomes the test.",
      },
      {
        type: "quote",
        text: "Use the agent to find the test. Do not let the agent be the test.",
      },
      {
        type: "code",
        lang: "js",
        code: "// The durable version of anything the agent discovered\ntest(\"empty recipient shows an inline error\", async ({ page }) => {\n  await page.goto(\"/checkout\");\n  await page.getByRole(\"button\", { name: \"Send\" }).click();\n  await expect(page.getByText(\"Enter a recipient\")).toBeVisible();\n  await expect(page.getByRole(\"button\", { name: \"Send\" })).toBeDisabled();\n});",
      },
      {
        type: "p",
        text: "The result is a suite that still explains itself in six months, plus a much faster first hour on any new feature. Both halves matter, and neither replaces the other.",
      },
    ],
  },
  {
    slug: "testing-chatbots-for-hallucination",
    title: "How I test a chatbot for hallucination",
    excerpt:
      "You cannot assert that a model is truthful in general. You can assert that it stays inside a known body of facts, and you can prove when it leaves.",
    category: "AI and LLM Testing",
    date: "2026-10-29",
    lastModified: "2026-10-29",
    readTime: 8,
    tags: ["LLM Testing", "Hallucination", "Evaluation"],
    takeaways: [
      "Hallucination is only measurable against a source. Get the ground truth before you write a single prompt.",
      "Build the probe set from real user questions, plus the near-misses: products that do not exist, policies that changed.",
      "Score claims as supported, unsupported, missing or refused, and run every probe several times.",
    ],
    body: [
      {
        type: "p",
        text: "The question I get most often is some version of: how do you test an answer that is generated? The honest answer is that you do not test the model in general. You test the product's claims against the sources it was given, on the questions your users actually ask.",
      },
      {
        type: "h2",
        text: "Start with a ground truth you can check",
      },
      {
        type: "p",
        text: "Hallucination only means something relative to a source. Before writing a single prompt, I want the documents, the price list, the policy page, the database rows. If the product team cannot hand me the ground truth, that is the first finding, and it is more important than any model behaviour.",
      },
      {
        type: "p",
        text: "With a source in hand, every answer splits into three testable pieces: is it supported, is it complete, and does it admit when it does not know. The first is a lookup. The second is a coverage question. The third is where most assistants fail publicly.",
      },
      {
        type: "h2",
        text: "Build the probe set from real questions",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Collect fifty real user questions from support tickets and chat logs.",
          "For each, write the supported answer and the source passage that proves it.",
          "Add the near-misses: questions about a product that does not exist, a policy that changed, a region you do not serve.",
          "Run each prompt several times. Nondeterminism is a property of the system, so a single pass is an anecdote.",
        ],
      },
      {
        type: "quote",
        text: "An assistant that invents a refund window is worse than one that says it does not know. Test for the second behaviour as deliberately as the first.",
      },
      {
        type: "h2",
        text: "Score behaviour, not prose",
      },
      {
        type: "p",
        text: "Fluency is a trap. A confident, well-formatted wrong answer looks better than a hesitant correct one to almost everyone, including reviewers. So the rubric scores only the claims: supported, unsupported, missing, or refused. Then a second pass checks whether the refusal was appropriate, because a model that refuses everything also passes a naive accuracy test.",
      },
      {
        type: "p",
        text: "Finally, we keep every run. A hallucination rate that moves from two percent to six percent between releases is the finding the product needs. A single bad screenshot is not.",
      },
    ],
  },
  {
    slug: "a-test-plan-is-a-risk-map",
    title: "A test plan is a risk map, not a checklist",
    excerpt:
      "Coverage you cannot justify is coverage you cannot defend. The document that matters names what could break, how badly, and who would notice.",
    category: "Software Quality Assurance",
    date: "2026-10-16",
    lastModified: "2026-10-16",
    readTime: 5,
    tags: ["Test Strategy", "Risk", "Planning"],
    takeaways: [
      "Write the plan around three columns: what can break, how bad it is, and how we would find out.",
      "If a failure has no way of being noticed, the plan is asking for monitoring, not more test cases.",
      "Record what you are deliberately not testing, and when you would revisit it.",
    ],
    body: [
      {
        type: "p",
        text: "I have inherited test plans that ran to forty pages and told me nothing. Every field, every validation, every state, listed with equal weight. Reading one, you cannot tell what the team is actually afraid of, which is the only question a plan exists to answer.",
      },
      {
        type: "p",
        text: "A useful plan is short and uncomfortable. It says: these five things can break, these two would hurt customers, this one would be invisible until an invoice goes out, and here is how we will know.",
      },
      {
        type: "h2",
        text: "The three columns I actually use",
      },
      {
        type: "list",
        items: [
          "What can break — the failure, described concretely, not the feature name",
          "How bad it is — money, trust, data, or annoyance; pick one and say why",
          "How we would find out — the check, the person, or the alarm that catches it",
        ],
      },
      {
        type: "p",
        text: "The third column is the one teams skip, and it is the one that changes behaviour. If a failure has no way of being noticed, the plan is really a request for monitoring, not a request for more test cases. Saying that out loud in planning is often more valuable than any suite I could write.",
      },
      {
        type: "quote",
        text: "Depth where a failure is expensive, breadth where it is cheap. Equal effort everywhere is a decision not to prioritise.",
      },
      {
        type: "p",
        text: "The plan also has to expire. I write down what we are deliberately not testing and when we would revisit it. A month later, that line is usually the most read sentence in the document.",
      },
    ],
  },
  {
    slug: "flaky-tests-are-a-signal",
    title: "Flaky tests are a signal, not noise",
    excerpt:
      "A test that fails one run in twenty is telling you something about the system. Deleting it only removes the messenger.",
    category: "Test Automation",
    date: "2026-09-30",
    lastModified: "2026-09-30",
    readTime: 6,
    tags: ["Test Reliability", "CI/CD", "Playwright"],
    takeaways: [
      "Triage a flaky test in isolation and in parallel before you change a line of it; the difference tells you which part is wrong.",
      "Wait on a condition, create your own data, and never assert on text another team owns.",
      "Fixed or quarantined with an owner and a date. Silent retries turn a reporting tool into a rubber stamp.",
    ],
    body: [
      {
        type: "p",
        text: "Every team I have joined has had a folder of tests everyone knows are unreliable. They get re-run, muted, or annotated with a ticket that nobody opens. The suite stays green enough to trust, which is precisely the danger.",
      },
      {
        type: "p",
        text: "A flaky test is a nondeterministic system under observation. Sometimes the nondeterminism is in the test: a sleep, a shared fixture, an assertion on a generated id. Sometimes it is in the product: a race in a request, a retry that hides a failure, an optimistic update that renders before the write lands. The test is the only place that difference becomes visible.",
      },
      {
        type: "h2",
        text: "Triage before you touch it",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Read the failure output, not the test name. The stack usually names the culprit.",
          "Run it twenty times in isolation. If it fails there, the test is wrong.",
          "Run it twenty times in parallel with the rest. If it only fails there, the isolation is wrong.",
          "If both are clean in the suite but dirty in CI, compare clocks, network and machine count before blaming the test.",
        ],
      },
      {
        type: "p",
        text: "Most flake I have fixed came from three habits: waiting on a condition instead of a duration, creating data inside the test instead of sharing a fixture, and asserting on text that another team owns. None of those are exotic problems, and all of them are cheap to prevent when the test is written.",
      },
      {
        type: "code",
        lang: "js",
        code: "// Wait for the outcome, not the wall clock\nawait expect(page.getByRole(\"status\")).toHaveText(\"Saved\");\n// Not: await page.waitForTimeout(2000);",
      },
      {
        type: "quote",
        text: "A suite you re-run until it passes is a suite that has stopped reporting.",
      },
      {
        type: "p",
        text: "The rule I ask teams to adopt is simple: a flaky test is either fixed, or quarantined with a date and an owner. Never silently retried. Retries are a reasonable safety net for infrastructure, and a terrible one for your own code.",
      },
    ],
  },
  {
    slug: "api-testing-beyond-the-happy-path",
    title: "API testing beyond the happy path",
    excerpt:
      "The 200 response is the least interesting thing an endpoint can return. The contract is in the failures, the limits and the ordering.",
    category: "API Testing",
    date: "2026-09-14",
    lastModified: "2026-09-14",
    readTime: 6,
    tags: ["API Testing", "Postman", "Contract"],
    takeaways: [
      "Test the documented error codes, not just the 200, and assert the body shape as well as the status.",
      "Call create twice. If the contract does not say what the second call returns, each client will decide differently.",
      "Authorisation and pagination edges catch more real defects than any happy-path pass.",
    ],
    body: [
      {
        type: "p",
        text: "A request that returns 200 with the expected body is a fine smoke test. It is not API testing. The behaviour that breaks clients lives in the edges: what the endpoint does when it is called twice, when the payload is a byte too large, when the token expired between the check and the write.",
      },
      {
        type: "h2",
        text: "The checks I run on every endpoint",
      },
      {
        type: "list",
        items: [
          "The documented error codes, one request each, asserting status and body shape",
          "Idempotency: the same create called twice, and what the second call returns",
          "Boundaries: empty string, maximum length, one past the maximum, unicode, null",
          "Authorisation: the same request with no token, an expired token, another user's id",
          "Ordering: does a list endpoint respect the sort it documents under a page boundary",
        ],
      },
      {
        type: "p",
        text: "Two of those catch more real defects than everything else combined. Authorisation because teams test it once at the gateway and never at the resource. Pagination because a sort on an unindexed column quietly returns duplicates at the page seam, and no client-side test ever notices.",
      },
      {
        type: "quote",
        text: "If the contract does not say what happens on the second call, the client will decide for you, differently in each language.",
      },
      {
        type: "p",
        text: "I keep these as a Postman collection per service, and export the important ones into the automated suite. The collection is documentation a developer will actually open, and the suite is the guard that keeps it true.",
      },
    ],
  },
  {
    slug: "context-retention-the-memory-test",
    title: "Context retention: the memory test most chatbots fail",
    excerpt:
      "Ask a model to remember a preference for thirty turns and you will find the failure seam quickly. It is rarely where the demo suggests.",
    category: "AI and LLM Testing",
    date: "2026-08-28",
    lastModified: "2026-08-28",
    readTime: 7,
    tags: ["LLM Testing", "Context Retention", "Chatbots"],
    takeaways: [
      "Measure four things: recall, correction, scope, and what happens when the window fills.",
      "Scoping fails silently and is the most unsettling failure: remembered preferences leak into unrelated requests.",
      "Run a long scripted conversation several times and report the turns where context was lost.",
    ],
    body: [
      {
        type: "p",
        text: "Chatbot demos are three turns long. Real conversations are forty, with a topic change in the middle and a correction near the end. Context retention is the difference between a system that answers and a system that listens, and it is testable.",
      },
      {
        type: "h2",
        text: "Four properties worth measuring",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Recall: a fact stated in turn two is still applied in turn thirty.",
          "Correction: a fact revised in turn twenty replaces the original, and the original is not repeated later.",
          "Scope: a preference for one order does not leak into the next unrelated request.",
          "Graceful loss: when the window fills, the assistant asks rather than inventing an old detail.",
        ],
      },
      {
        type: "p",
        text: "Scoping is the one teams forget. An assistant that remembers your dietary preference is helpful; one that applies it to a request about your invoice is unsettling. Both come from the same mechanism, so testing recall without testing scope gives a false sense of progress.",
      },
      {
        type: "quote",
        text: "Memory is only good behaviour if it knows where to stop.",
      },
      {
        type: "p",
        text: "The probe script is deliberately long and boring: a scripted conversation of forty turns, each with the expected carry-over, run five times. The output is a table of turns where the context was lost. That table is the bug report, and it is far more persuasive than a screenshot of one bad reply.",
      },
      {
        type: "p",
        text: "When a loss appears, I check whether it is a window size problem or a summarisation problem before filing anything. The first is a configuration change. The second is a product decision about what gets kept, and it deserves a real conversation rather than a ticket.",
      },
    ],
  },
  {
    slug: "reading-a-coverage-number-honestly",
    title: "Reading a coverage number honestly",
    excerpt:
      "Ninety-five percent coverage can mean a well-tested product or an exhausted team. The number alone cannot tell you which.",
    category: "Software Quality Assurance",
    date: "2026-08-11",
    lastModified: "2026-08-11",
    readTime: 5,
    tags: ["Coverage", "Metrics", "Reporting"],
    takeaways: [
      "Coverage records which lines ran, not whether the assertions were worth writing.",
      "Report it beside escaped defects and suite duration, never on its own.",
      "A sudden drop in a risky area is the useful signal; a rising percentage on its own is not.",
    ],
    body: [
      {
        type: "p",
        text: "I have quoted coverage figures in interviews, and I have watched them be quoted in release reviews as if they were a health score. They are not. Coverage measures which lines were executed while a test ran. It says nothing about whether the assertions were worth writing.",
      },
      {
        type: "p",
        text: "The failure mode is familiar. A team chases a target, adds tests that call a function and assert that it returns something, and the number climbs while the suite's ability to catch a regression stays flat. The metric improved and the product did not.",
      },
      {
        type: "h2",
        text: "What I ask instead",
      },
      {
        type: "list",
        items: [
          "Which user journeys have an assertion that would fail if the journey broke?",
          "Which recent production defects would this suite have caught, and which slipped through?",
          "Where is coverage low on code that handles money, permissions or migrations?",
          "How long does the suite take, and does anyone read a failure before re-running?",
        ],
      },
      {
        type: "quote",
        text: "Coverage is a map of where you have looked, not a measure of what you found.",
      },
      {
        type: "p",
        text: "I still track coverage, because a sudden drop in a risky area is a genuinely useful alarm. But I report it next to escaped defects and suite duration, never alone. That combination tells a team where the risk actually sits, which is the only reason to measure anything.",
      },
    ],
  },
  {
    slug: "exploratory-testing-inside-a-sprint",
    title: "Exploratory testing inside a two-week sprint",
    excerpt:
      "Exploratory testing is not what is left after the scripted cases. Give it a charter, an hour and a place in the definition of done.",
    category: "Software Quality Assurance",
    date: "2026-07-24",
    lastModified: "2026-07-24",
    readTime: 5,
    tags: ["Exploratory Testing", "Agile", "Test Design"],
    takeaways: [
      "A charter names the area, the angle and the time box, which is what lets a session survive a sprint board.",
      "Log what you tried and expected with timestamps; the finding is usually in the step before the finding.",
      "The output is a short note with coverage, questions and one next guess, not a pass or fail.",
    ],
    body: [
      {
        type: "p",
        text: "In a sprint, exploratory testing usually loses. The scripted cases are visible, the ticket asks for them, and the remaining hour before release is not enough to explore anything with intent. So it gets replaced by a quick click-through that everyone calls exploratory and nobody records.",
      },
      {
        type: "h2",
        text: "A charter beats a mood",
      },
      {
        type: "p",
        text: "The fix is small: write a charter before you start. One sentence naming the area, the angle and the time box. Then the session has an end condition and a result you can report, which is what makes it survive contact with a sprint board.",
      },
      {
        type: "list",
        items: [
          "Explore the checkout coupons for thirty minutes, hunting for combinations that bypass the minimum spend.",
          "Explore the profile settings for forty-five minutes, hunting for states that persist after logout.",
          "Explore the import screen for thirty minutes, hunting for failures that leave partial data behind.",
        ],
      },
      {
        type: "p",
        text: "During the session I keep a running log with timestamps: what I tried, what I expected, what happened. It reads badly and it is worth everything later, because the interesting findings are usually in the step before the interesting finding.",
      },
      {
        type: "quote",
        text: "Scripted tests prove the system does what you specified. Exploratory sessions find out what it does anyway.",
      },
      {
        type: "p",
        text: "The output is not a pass or a fail. It is a short note: three areas covered, two questions for the product owner, one defect filed, and one guess at where the next hour should go. That note is how exploratory work earns a permanent slot in the sprint.",
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatPostDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
