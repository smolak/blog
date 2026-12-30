export interface SavedTweet {
  id: string
  lang: string
  createdAt: string
  text: string
  replyTo?: { screenName: string; id: string }
  author: { name: string; screenName: string; avatar: string; verified: boolean }
  photos: { url: string; width: number; height: number; alt: string }[]
}

// X rejects the requests react-tweet makes to load a tweet, so the tweets used in posts are kept here.
const tweets: SavedTweet[] = [
  {
    id: '1765089261374914957',
    lang: 'en',
    createdAt: '2024-03-05T18:57:28.000Z',
    text: `ceiling is being raised. cursor's copilot helped us write "superhuman code" for a critical feature. We can read this code, but VERY few engineers out there could write it from scratch.

Took lots of convincing too. "come on, this must be possible, try harder". and obviously- done in parts.`,
    replyTo: { screenName: 'yoheinakajima', id: '1765076704710853044' },
    author: {
      name: 'Atai Barkai',
      screenName: 'ataiiam',
      avatar: 'https://pbs.twimg.com/profile_images/1649413157893316608/qAX0jKbI_normal.jpg',
      verified: true,
    },
    photos: [
      {
        url: 'https://pbs.twimg.com/media/GH7aS62aEAA95zv.jpg',
        width: 1606,
        height: 1294,
        alt: 'A diff adding MappedParameterTypes, a TypeScript type built from about ten nested conditional types',
      },
    ],
  },
]

export default tweets
