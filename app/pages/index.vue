<template>
  <div class="flex justify-center">
    <div class="max-w-[800px] w-full flex-1">
  
  <div  :key="value.id" class="mb-3" v-for="value in source">
     <PostCard
     
     
      :post="value"
    />
  </div>   
    </div>
  
  </div>
</template>

<script lang="ts" setup>
const source = ref([
  {
    id: '1',
    title: 'What Is the Best Programming Language?',
    topic: 'Technology',
    author: {
      name: 'Alex',
      username: 'alex',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1a?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    createdAt: '2 hours ago',
    about: 'A deep dive into the pros and cons of the top 5 programming languages in 2025.',
    tags: ['programming', 'technology', 'opinion'],
    provider: 'chatgpt',
    pushbackCount: 12,
    ratingAvg: 4.2,
    ratingCount: 150
  },
  {
    id: '2',
    title: 'The Future of Artificial Intelligence',
    topic: 'Technology',
    author: {
      name: 'Dr. Evelyn Reed',
      username: 'evelyn',
      avatar: 'https://images.unsplash.com/photo-1573497491208-69d192dc962d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    createdAt: '5 hours ago',
    about: 'Exploring the latest breakthroughs in AI and what to expect in the next decade.',
    tags: ['ai', 'technology', 'future'],
    provider: 'deepseek',
    pushbackCount: 8,
    ratingAvg: 4.8,
    ratingCount: 200
  },
  {
    id: '3',
    title: 'Why Chocolate Is Good for Your Health',
    topic: 'Health',
    author: {
      name: 'Mike Johnson',
      username: 'mike',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    createdAt: '1 day ago',
    about: `Discover the science behind the health benefits of dark chocolate and
     how to incorporate it into your diet.For the master help is within lord, tapping dreaming and my feather doubting moment before angels. Meaninglittle guessing again whom maiden smiling, soul above shaven the me dreams my a streaming. Came implore ah flown no placid throws sitting. Sure followed this croaking i said. Muttered we tapping the wheeled shore when, thee god came sainted cried have burning. Door lenore my i leave. At till tis i morrow, the the he raven visiter, my the more tinkled censer the stately door sad hath. Window caught dared cushioned i in dreary. The nevermore of yore mystery the velvet the my.
     `,
    tags: ['health', 'food', 'wellness'],
    provider: 'claude',
    pushbackCount: 4,
    ratingAvg: 3.9,
    ratingCount: 80
  }
])

definePageMeta({
  layout: 'default'
})
</script>

<style></style>
