import React from "react"

import Button from "./Button"

const NewsletterForm = () => (
  <div className="mt-8 xl:mt-0">
    <h3 className="text-sm font-medium text-white tracking-wider uppercase">
      Subscribe to our newsletter
    </h3>
    <p className="mt-4 text-base text-gray-300">
      The latest news, articles, and resources, sent to your inbox weekly.
    </p>
    <form className="mt-4 sm:flex sm:max-w-md">
      <label htmlFor="email-address" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          type="email"
          name="email-address"
          id="email-address"
          autoComplete="email"
          required
          className="appearance-none min-w-0 w-full bg-white border border-gray-300 rounded-xl shadow-sm py-2 px-4 text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-midnight-blue focus:border-midnight-blue focus:placeholder-gray-400"
          placeholder="Enter your email"
        />
        <Button element="button" type="button">
          Subscribe
        </Button>
      </div>
    </form>
  </div>
)

export default NewsletterForm
