import java.util.ArrayList;
import java.util.List;

// Test client for running the example.
public class Main {
    public static void main(String[] args) {
        AdSequence advert = new AdSequence();
        advert.addClip(new VideoClip("intro"));
        advert.addClip(new SoundClip("jingle"));
        AdSequence campaign = new AdSequence();
        campaign.addClip(advert);
        campaign.addClip(new VideoClip("outro"));
        campaign.play();
    }
}

// Q2c: Component
abstract class MediaClip {
    public abstract void play();
}

// Leaves
class VideoClip extends MediaClip {
    private final String name;

    public VideoClip(String name) {
        this.name = name;
    }

    public void play() {
        System.out.println("video " + name);
    }
}

class SoundClip extends MediaClip {
    private final String name;

    public SoundClip(String name) {
        this.name = name;
    }

    public void play() {
        System.out.println("sound " + name);
    }
}

// Composite
class AdSequence extends MediaClip {
    private final List<MediaClip> clips = new ArrayList<>();

    public void addClip(MediaClip clip) {
        clips.add(clip);
    }

    public void removeClip(MediaClip clip) {
        clips.remove(clip);
    }

    public MediaClip getChild(int i) {
        return clips.get(i);
    }

    public void play() {
        for (MediaClip clip : clips) {
            clip.play();
        }
    }
}
