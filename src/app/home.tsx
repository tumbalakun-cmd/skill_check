import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';

const categories = ['Popular', 'Design', 'Technology', 'Business', 'Creative'];

const courses = [
  {
    title: 'UI/UX Heuristics Evaluation',
    level: 'Intermediate',
    duration: '20m',
    tests: '14 verification tests',
    category: 'Design'
    //image:
  },
  {
    title: 'Python Scripting for Automation',
    level: 'Beginner',
    duration: '15m',
    tests: '8 verification tests',
    category: 'Technology'
    //image:
  },
  {
    title: 'Strategic Editorial & Copywriting',
    level: 'Advanced',
    duration: '25m',
    tests: '18 verification tests',
    category: 'Creative'
    //image:
  },
  {
    title: 'Product Funnel & Cohort Analysis',
    level: 'Intermediate',
    duration: '18m',
    tests: '12 verification tests',
    category: 'Business',
    //image:
  }
];

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('Popular');

  function handleLogout(){
    router.replace('/');
  }

  function handleCoursePress(){
    router.replace(`/course`);
  }

  const visibleCourses =
    activeCategory === 'Popular'
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <View className="flex-1 bg-background">

      {/* Header */}
      <View className="h-20 px-5 flex-row items-center justify-between bg-surface border-b border-surface-high">
        <View className="flex-row items-center gap-2">
          <View className="w-10 h-9 rounded-xl bg-secondary items-center justify-center">
            <Text className="font-sans text-lg font-bold text-ink-on-dark">S</Text>
          </View>
          <Text className="font-sans text-lg font-bold text-ink">Skill Check</Text>
        </View>

        <View className="flex-row items-center gap-4">
          <Text className="font-sans text-sm font-semibold text-ink-muted">Home</Text>
          <Pressable
            onPress={handleLogout}
            className="w-9 h-9 rounded-full bg-surface-highest items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel="Log out"
          >
            <Text className="font-sans text-sm font-bold text-ink">AD</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View className="px-5 pt-5 pb-3">
          <View className="flex-row items-center justify-between">
            <View className="flex-1 pr-2">
              <Text className="font-sans text-label-sm font-bold tracking-widest text-slate">
                DASHBOARD
              </Text>
              <Text className="mt-1 font-sans text-headline-lg-mobile font-bold text-ink">
                Welcome back, ...
              </Text>
            </View>
          </View>
        </View>

        {/* Metrics */}
        <View className="px-5 py-2">
          <View className="flex-row items-center rounded-xl bg-surface-lowest px-2 py-4">
            <View className="flex-1 items-center">
              <Text className="font-sans text-xl font-bold text-ink">12</Text>
              <Text className="mt-1 font-sans text-[10px] text-slate">Skills Checked</Text>
            </View>
            <View className="h-9 w-px bg-surface-high" />
            <View className="flex-1 items-center">
              <Text className="font-sans text-xl font-bold text-secondary">92%</Text>
              <Text className="mt-1 font-sans text-[10px] text-slate">Avg Accuracy</Text>
            </View>
            <View className="h-9 w-px bg-surface-high" />
            <View className="flex-1 items-center">
              <Text className="font-sans text-xl font-bold text-ink">4</Text>
              <Text className="mt-1 font-sans text-[10px] text-slate">Certificates</Text>
            </View>
          </View>
        </View>

        {/* Continue learning */}
        <View className="pt-5">
          <View className="px-5 mb-3 flex-row items-center justify-between">
            <Text className="font-sans text-headline-sm font-bold text-ink">Continue learning</Text>
            <Pressable>
              <Text className="font-sans text-label-md font-bold text-secondary">View all  ›</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
          >
            <View className="w-[270px] rounded-xl bg-surface-lowest p-3">
              <View className="h-32 overflow-hidden rounded-lg bg-surface-high">

                <View className="absolute left-2 top-2 rounded-full bg-primary-dark px-2 py-1">
                  <Text className="font-sans text-[10px] font-semibold text-ink-on-dark">Module 4 of 6</Text>
                </View>
                <View className="absolute bottom-2 right-2 rounded-full bg-surface-lowest/95 px-2 py-1">
                  <Text className="font-sans text-[10px] font-semibold text-ink">◷ 12 min left</Text>
                </View>
              </View>
              <View className="mt-3">
                <View className="flex-row justify-between">
                  <Text className="font-sans text-[10px] font-bold uppercase tracking-wider text-secondary">
                    Design Systems
                  </Text>
                  <Text className="font-sans text-[10px] text-slate">65%</Text>
                </View>
                <Text className="mt-1 font-sans text-label-lg font-bold text-ink">
                  Mastering Product Design
                </Text>
                <View className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-highest">
                  <View className="h-full w-[65%] rounded-full bg-secondary" />
                </View>
              </View>
              <Pressable 
                onPress={handleCoursePress}
                className="mt-3 h-10 flex-row items-center justify-center rounded-lg bg-primary-dark"
              >
                <Text className="font-sans text-label-md font-bold text-ink-on-dark">Resume Assessment  →</Text>
              </Pressable>
            </View>

            <View className="w-[270px] rounded-xl bg-surface-lowest p-3">
              <View className="h-32 overflow-hidden rounded-lg bg-surface-high">

                <View className="absolute left-2 top-2 rounded-full bg-primary-dark px-2 py-1">
                  <Text className="font-sans text-[10px] font-semibold text-ink-on-dark">Module 2 of 5</Text>
                </View>
                <View className="absolute bottom-2 right-2 rounded-full bg-surface-lowest/95 px-2 py-1">
                  <Text className="font-sans text-[10px] font-semibold text-ink">◷ 15 min test</Text>
                </View>
              </View>
              <View className="mt-3">
                <View className="flex-row justify-between">
                  <Text className="font-sans text-[10px] font-bold uppercase tracking-wider text-secondary">
                    Quantitative
                  </Text>
                  <Text className="font-sans text-[10px] text-slate">40%</Text>
                </View>
                <Text className="mt-1 font-sans text-label-lg font-bold text-ink">
                  Advanced Data Analysis
                </Text>
                <View className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-highest">
                  <View className="h-full w-[40%] rounded-full bg-secondary" />
                </View>
              </View>
              <Pressable className="mt-3 h-10 flex-row items-center justify-center rounded-lg bg-primary-dark">
                <Text className="font-sans text-label-md font-bold text-ink-on-dark">Resume Assessment  →</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>

        {/* Daily challenge */}
        <View className="px-5 pt-5">
          <Pressable className="flex-row items-center gap-3 rounded-xl bg-surface-low p-4">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-secondary">
              <Text className="font-sans text-xl font-bold text-ink-on-dark">ϟ</Text>
            </View>
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="font-sans text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Daily Diagnostic
                </Text>
                <Text className="rounded bg-tertiary-peach px-1.5 py-0.5 font-sans text-[10px] font-bold text-tertiary-brown">
                  +50 XP
                </Text>
              </View>
              <Text className="mt-1 font-sans text-label-lg font-bold text-ink">
                Figma Prototyping Speed Test
              </Text>
              <Text className="mt-1 font-sans text-body-sm text-slate">
                5 quick questions on auto-layout tokens and component variants.
              </Text>
            </View>
            <Text className="font-sans text-lg text-ink">›</Text>
          </Pressable>
        </View>

        {/* Explore skills */}
        <View className="pt-7">
          <View className="mb-4 flex-row items-center justify-between px-5">
            <Text className="font-sans text-headline-sm font-bold text-ink">Explore new skill</Text>
            <Text className="font-sans text-[10px] font-medium text-slate">64 assessments available</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          >
            {categories.map((category) => {
              const selected = activeCategory === category;
              return (
                <Pressable
                  key={category}
                  onPress={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 ${
                    selected ? 'bg-primary-dark' : 'bg-surface-lowest'
                  }`}
                >
                  <Text
                    className={`font-sans text-label-md font-semibold ${
                      selected ? 'text-ink-on-dark' : 'text-slate'
                    }`}
                  >
                    {category}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View className="mt-4 flex-row flex-wrap px-5">
            {visibleCourses.map((course) => (
              <Pressable
                key={course.title}
                className="mb-3 w-1/2 px-1.5"
              >
                <View className="rounded-xl bg-surface-lowest p-2.5">
                  <View className="h-24 overflow-hidden rounded-lg bg-surface-high">
                    <View className="absolute right-1.5 top-1.5 rounded-full bg-surface-lowest/95 px-2 py-1">
                      <Text className="font-sans text-[9px] font-bold text-secondary">✓ Check</Text>
                    </View>
                  </View>
                  <View className="mt-2">
                    <View className="flex-row items-center gap-1">
                      <Text className="rounded bg-surface-container px-1.5 py-1 font-sans text-[9px] text-ink-muted">
                        {course.level}
                      </Text>
                      <Text className="font-sans text-[10px] text-slate">• {course.duration}</Text>
                    </View>
                    <Text className="mt-2 font-sans text-label-md font-bold text-ink">
                      {course.title}
                    </Text>
                    <Text className="mt-1 font-sans text-[10px] text-slate">{course.tests}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom navigation */}
      <View className="absolute bottom-0 left-0 right-0 h-[76px] flex-row items-center justify-around border-t border-surface-high bg-surface-lowest px-2">
        <Pressable className="w-16 items-center gap-1">
          <Text className="font-sans text-xl text-ink">⌂</Text>
          <Text className="font-sans text-[10px] font-bold text-ink">Home</Text>
        </Pressable>
        <Pressable className="w-16 items-center gap-1">
          <Text className="font-sans text-xl text-slate">⌕</Text>
          <Text className="font-sans text-[10px] text-slate">Explore</Text>
        </Pressable>
        <Pressable className="w-16 items-center gap-1">
          <Text className="font-sans text-xl text-slate">▤</Text>
          <Text className="font-sans text-[10px] text-slate">Assessment</Text>
        </Pressable>
        <Pressable 
          onPress={handleLogout}
          className="w-16 items-center gap-1">
        
          <Text className="font-sans text-xl text-slate">♙</Text>
          <Text className="font-sans text-[10px] text-slate">Profile</Text>
        </Pressable>
      </View>
    </View>
  );
}
