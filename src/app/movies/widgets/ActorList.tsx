"use client";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Cast } from "@/types/movies";
import Link from "next/link";
import { useState } from "react";
import { BiSolidImageAlt } from "react-icons/bi";

interface ActorListProps {
  cast: Cast[];
}

const ActorList = ({ cast }: ActorListProps) => {
  const [showMore, setShowMore] = useState(12);

  return (
    <div className="py-20">
      <h1 className="text-center font-bold mb-8 text-5xl">Actors</h1>
      {cast.length > 0 ? (
        <div>
          <Container className="flex gap-4 flex-wrap items-center justify-center">
            {cast.slice(0, showMore).map((person) => (
              <Link
                href={`/person/${person.id}`}
                key={person.id}
                className="mt-10 w-25"
              >
                {person.profile_path ? (
                  <img
                    src={
                      "https://www.themoviedb.org/t/p/w300" +
                      person.profile_path
                    }
                    alt={person.name}
                    className="rounded-xl"
                  />
                ) : (
                  <div className="flex justify-center items-center w-25 h-37.5 bg-primary rounded-lg">
                    <BiSolidImageAlt size={50} />
                  </div>
                )}
                <h1 className="mt-1 font-semibold text-sm w-full whitespace-nowrap text-ellipsis overflow-hidden">
                  {person.original_name}
                </h1>
              </Link>
            ))}
          </Container>
          {cast.length > 6 && (
            <div className="flex justify-center my-10">
              {showMore < cast.length ? (
                <Button onClick={() => setShowMore(showMore + 6)}>
                  Show More
                </Button>
              ) : (
                <div>
                  {cast.length > 6 && cast.length < 12 ? (
                    <div></div>
                  ) : (
                    <Button onClick={() => setShowMore(12)}>Show Less</Button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="my-20 text-center text-gray-400 text-4xl">
          No Actors available.
        </div>
      )}
    </div>
  );
};

export default ActorList;
