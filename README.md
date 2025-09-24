# Retirement Calculator

The application is deployed at https://retirement-calculator-orpin.vercel.app.

Or you can view it locally by running <code>npm run dev</code>

The application was built using [Next.js](https://nextjs.org) and [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). It also uses [Shadcn](https://ui.shadcn.com/) components.

## Areas for improvement

Given more time, here are some things I would fix / improve:

- I'd implement the adjustments for inflation
- I would improve the error handling / validation of the inputs by showing the error message underneath the form field, rather than to the right of the form in a separate component. And I would validate each for field individually as they are filled out, rather than only once we have all non-null entries as is the case now.
- A user can still enter a full-stop or comma in the integer fields for Current Age and Retirement Age. I'd prevent this by stripping them out, probably using a regular expression in the change handlers.
- I would handle a 0% interest rate in the calculation. At the moment it causes a divide by zero error and we get NaN for the savings result.
- I'd add a [skeleton](https://ui.shadcn.com/docs/components/skeleton) to the chart section before the chart appears / while the user is still filling out the form. This would indicate to the user that a chart will appear later once they have completed the form.
