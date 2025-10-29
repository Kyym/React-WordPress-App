import React from "react";
import { View, Text, ImageBackground, TouchableOpacity } from "react-native";
import { SwiperFlatList } from "react-native-swiper-flatlist";
import { decode } from "html-entities";
import { imageCarouselStyle } from "../styles/imageCarouselStyle";

interface Post {
  id: number;
  title: { rendered: string };
  jetpack_featured_media_url: string;
}

interface ImageCarouselProps {
  featuredPosts: Post[];
  onPressPost?: (post: Post) => void;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ featuredPosts, onPressPost }) => {
  return (
    <View style={imageCarouselStyle.wrapper}>
      <SwiperFlatList
        autoplay
        autoplayDelay={3}
        autoplayLoop
        showPagination
      >
        {featuredPosts.map((post) => (
          <TouchableOpacity key={post.id} activeOpacity={0.9} onPress={() => onPressPost?.(post)}>
            <ImageBackground
              source={{ uri: post.jetpack_featured_media_url }}
              resizeMode="cover"
              style={imageCarouselStyle.slide}
            >
              <View style={imageCarouselStyle.overlay}>
                <Text style={imageCarouselStyle.title}>
                  {decode(post.title.rendered)}
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ))}
      </SwiperFlatList>
    </View>
  );
};

export default ImageCarousel;
