# Keep Kotlin metadata and Compose runtime classes safe during R8 full-mode shrinking
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

# DataStore Preferences
-keepclassmembers class * extends androidx.datastore.preferences.protobuf.GeneratedMessageLite {
    <fields>;
}

# Remove verbose debug logs in release builds
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int d(...);
    public static int i(...);
}
