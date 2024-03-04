import React from "react"
import Container from "./Container"
import clsx from "clsx"

const FeaturesSection = ({ row = true, features = [] }) => (
  <div className="bg-white relative overflow-hidden">
    <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full">
      <div
        className="relative h-full text-lg max-w-prose mx-auto"
        aria-hidden="true"
      >
        <svg
          className="absolute top-12 left-full transform translate-x-32"
          width={404}
          height={384}
          fill="none"
          viewBox="0 0 404 384"
        ></svg>
        <svg
          className="absolute top-1/2 right-full transform -translate-y-1/2 -translate-x-32"
          width={404}
          height={384}
          fill="none"
          viewBox="0 0 404 384"
        >
          <defs>
            <pattern
              id="f210dbf6-a58d-4871-961e-36d5016a0f49"
              x={0}
              y={0}
              width={20}
              height={20}
              patternUnits="userSpaceOnUse"
            >
              <rect
                x={0}
                y={0}
                width={4}
                height={4}
                className="text-dodger-blue/20"
                fill="currentColor"
              />
            </pattern>
          </defs>
          <rect
            width={404}
            height={384}
            fill="url(#f210dbf6-a58d-4871-961e-36d5016a0f49)"
          />
        </svg>
      </div>
    </div>
    <Container className={clsx("py-8 md:py-16", !row && "md:max-w-3xl")}>
      {features.map(feature => (
        <div
          key={feature.name}
          className={clsx("lg:grid lg:gap-x-8 py-8", row && "lg:grid-cols-5")}
        >
          <div
            className={clsx(
              "mr-4 lg:col-span-2",
              row && "text-right",
              !row && "mb-8",
            )}
          >
            <p className="text-lg uppercase font-medium text-midnight-blue after:bg-gray-900 ">
              {feature.name}
            </p>
            <hr className="inline-block bg-midnight-blue border-0 h-1 w-24 md:w-24" />
          </div>
          <div className="lg:mt-0 lg:col-span-3">
            <p className="text-lg text-gray-500">{feature.description}</p>
          </div>
        </div>
      ))}
    </Container>
  </div>
)

export default FeaturesSection
