// index.tsx
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // updated import
import Swiper from "react-native-swiper";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    key: "one",
    title: "Join the Green Movement",
    description: "Contribute to sustainability with easy, effective recycling.",
    img: require("../assets/images/illustation1.png"),
  },
  {
    key: "two",
    title: "Nearby Recycling Stations",
    description: "Find the nearest recycling drop-off points with real-time updates.",
    img: require("../assets/images/illustation2.png"),
  },
  {
    key: "three",
    title: "Smart Waste Identification",
    description: "Instantly identify your waste and get proper disposal instructions with AI.",
    img: require("../assets/images/illustation3.png"),
  },
];

const Index = () => {
  const router = useRouter();
  const swiperRef = useRef(null);
  const [index, setIndex] = useState(0);

  const handleRoute = () => {
    router.replace("/loading");
  };

  const handleSkip = () => {
    router.replace("/");
  };

  const onIndexChanged = (i) => {
    setIndex(i);
  };

  const goNext = () => {
    if (swiperRef.current) swiperRef.current.scrollBy(1);
  };

  const goBack = () => {
    if (swiperRef.current) swiperRef.current.scrollBy(-1);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={styles.safe.backgroundColor} />
      <View style={styles.container}>
        <Swiper
          ref={swiperRef}
          loop={false}
          autoplay={true}
          autoplayTimeout={4.5}
          onIndexChanged={onIndexChanged}
          paginationStyle={styles.paginationStyle}
          dotStyle={styles.inActiveDot}
          activeDotStyle={styles.activeDot}
          removeClippedSubviews={false}
        >
          {slides.map((s) => (
            <View key={s.key} style={styles.onboardingContainer}>
              <Image source={s.img} style={styles.image} resizeMode="contain" />
              <Text style={styles.title}>{s.title}</Text>
              <Text style={styles.description}>{s.description}</Text>
            </View>
          ))}
        </Swiper>

        {/* Bottom Controls */}
        <View style={styles.bottomRow}>
          <TouchableOpacity
            style={styles.leftControl}
            onPress={() => (index === 0 ? handleSkip() : goBack())}
            accessibilityLabel={index === 0 ? "Skip" : "Back"}
          >
            <Text style={styles.leftControlText}>{index === 0 ? "Skip" : "Back"}</Text>
          </TouchableOpacity>

          <View style={styles.centerSpace} />

          {index === slides.length - 1 ? (
            <TouchableOpacity
              style={styles.getStartedBtn}
              onPress={handleRoute}
              accessibilityLabel="Get started"
            >
              <Text style={styles.getStartedText}>Get started</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.nextBtn} onPress={goNext} accessibilityLabel="Next">
              <View style={styles.nextInner}>
                <Text style={styles.nextArrow}>›</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Index;

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const LIGHT_ACCENT = "#CFF1C8";
const DARK = "#141B34";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
    backgroundColor: BG,
    marginTop: 20,
  },
  onboardingContainer: {
    flex: 1,
    alignItems: "center",
    paddingTop: Math.round(height * 0.06),
    paddingHorizontal: 24,
  },
  image: {
    width: width * 0.78,
    height: height * 0.42,
    marginBottom: 12,
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: DARK,
    marginTop: 6,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    fontWeight: "400",
    color: "#6B756F",
    marginTop: 12,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  paginationStyle: {
    position: "absolute",
    bottom: 110,
    left: 0,
    right: 0,
  },
  activeDot: {
    width: 22,
    height: 6,
    borderRadius: 4,
    backgroundColor: ACCENT,
    marginLeft: 6,
    marginRight: 6,
  },
  inActiveDot: {
    width: 10,
    height: 6,
    borderRadius: 4,
    backgroundColor: "#D9EAD4",
    marginLeft: 6,
    marginRight: 6,
  },
  bottomRow: {
    position: "absolute",
    left: 24,
    right: 24,
    bottom: 28,
    flexDirection: "row",
    alignItems: "center",
  },
  leftControl: {
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  leftControlText: {
    color: "#6B756F",
    fontSize: 14,
  },
  centerSpace: {
    flex: 1,
  },
  nextBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  nextInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: LIGHT_ACCENT,
    justifyContent: "center",
    alignItems: "center",
  },
  nextArrow: {
    fontSize: 26,
    color: ACCENT,
    marginTop: -2,
  },
  getStartedBtn: {
    backgroundColor: ACCENT,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 22,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  getStartedText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
