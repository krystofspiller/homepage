import { http, passthrough } from "msw"

import { server } from "@mocks/node"

import { YOUTUBE_VIDEO_ID_DEFAULT } from "./constants"
import { getLatestYouTubeVideo } from "./youtube"

describe("YouTube API", () => {
  it("should fetch latest YouTube video", async () => {
    expect.assertions(2)

    server.use(http.get("https://www.googleapis.com/youtube/*", passthrough))

    const videoId = await getLatestYouTubeVideo()

    expect(videoId).not.toBe(YOUTUBE_VIDEO_ID_DEFAULT)

    expectTypeOf(videoId).toBeString()

    expect(videoId).toHaveLength(YOUTUBE_VIDEO_ID_DEFAULT.length)
  })
})
