package com.kai.samurai

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.launch

private val android.content.Context.dataStore by preferencesDataStore(name = "kai_settings")

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { KaiTheme { KaiApp() } }
    }
}

private val Ink = Color(0xFF101014)
private val Panel = Color(0xFF1B1A20)
private val Gold = Color(0xFFD6B56D)
private val Muted = Color(0xFFB9B2A3)
private val Crimson = Color(0xFFB94B50)
private val Jade = Color(0xFF4D9A7B)
private val Sapphire = Color(0xFF5685C7)
private val Amethyst = Color(0xFF9873B8)
private val Bronze = Color(0xFFB77B4B)
private val Sakura = Color(0xFFD58AA8)
private val Teal = Color(0xFF4C9DA0)

@Composable
private fun KaiTheme(content: @Composable () -> Unit) {
    val scheme = darkColorScheme(
        primary = Gold, secondary = Jade, tertiary = Sapphire,
        background = Ink, surface = Panel, onBackground = Color(0xFFF4EFE4),
        onSurface = Color(0xFFF4EFE4)
    )
    MaterialTheme(colorScheme = scheme, content = content)
}

private enum class Destination(val label: String) {
    Home("Home"), People("People"), Library("Library"), Search("Search"), More("More")
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun KaiApp() {
    var current by remember { mutableStateOf(Destination.Home) }
    var drawerOpen by remember { mutableStateOf(false) }
    var query by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()
    val context = androidx.compose.ui.platform.LocalContext.current
    val appLockKey = booleanPreferencesKey("app_lock_enabled")
    val appLockEnabled by context.dataStore.data.map { it[appLockKey] ?: false }
        .collectAsState(initial = false)

    val imagePicker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri ->
        if (uri != null) {
            // Prototype only: persistable copy into app-private media storage is on the roadmap.
        }
    }

    val drawerState = rememberDrawerState(DrawerValue.Closed)
    LaunchedEffect(drawerOpen) {
        if (drawerOpen) drawerState.open() else drawerState.close()
    }

    ModalNavigationDrawer(
        drawerState = drawerState,
        drawerContent = {
            ModalDrawerSheet(
                drawerContainerColor = Panel,
                modifier = Modifier.widthIn(max = 340.dp).fillMaxHeight()
            ) {
                Text("K A I", color = Gold, fontSize = 27.sp, fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(22.dp))
                Text("IMPERIAL MENU", color = Muted, fontSize = 11.sp,
                    modifier = Modifier.padding(horizontal = 22.dp, vertical = 6.dp))
                listOf("COMIEX", "Games", "Video Player", "Settings & Control",
                    "Favourites", "Recently Viewed", "Downloads", "Storage Management").forEach { item ->
                    NavigationDrawerItem(
                        label = { Text(item) },
                        selected = false,
                        onClick = {
                            current = Destination.More
                            drawerOpen = false
                        },
                        modifier = Modifier.padding(horizontal = 12.dp),
                        colors = NavigationDrawerItemDefaults.colors(
                            unselectedContainerColor = Color.Transparent,
                            unselectedTextColor = Color(0xFFF4EFE4),
                            unselectedIconColor = Gold
                        )
                    )
                }
            }
        },
        gesturesEnabled = true
    ) {
        Scaffold(
            containerColor = Ink,
            topBar = {
                TopAppBar(
                    title = {
                        Column {
                            Text("KAI", color = Gold, fontWeight = FontWeight.ExtraBold, letterSpacing = 4.sp)
                            Text("THE IMPERIAL LIBRARY", color = Muted, fontSize = 9.sp, letterSpacing = 2.sp)
                        }
                    },
                    actions = {
                        IconButton(onClick = { current = Destination.Search }) {
                            Icon(Icons.Default.Search, contentDescription = "Search", tint = Gold)
                        }
                        IconButton(onClick = { drawerOpen = true }) {
                            Icon(Icons.Default.Menu, contentDescription = "Open menu", tint = Gold)
                        }
                    },
                    colors = TopAppBarDefaults.topAppBarColors(containerColor = Ink)
                )
            },
            bottomBar = {
                NavigationBar(containerColor = Panel, contentColor = Gold) {
                    Destination.entries.forEach { dest ->
                        NavigationBarItem(
                            selected = current == dest,
                            onClick = {
                                if (dest == Destination.More) drawerOpen = true else current = dest
                            },
                            icon = {
                                Icon(
                                    when (dest) {
                                        Destination.Home -> Icons.Default.Home
                                        Destination.People -> Icons.Default.People
                                        Destination.Library -> Icons.Default.Collections
                                        Destination.Search -> Icons.Default.Search
                                        Destination.More -> Icons.Default.MoreHoriz
                                    }, contentDescription = dest.label
                                )
                            },
                            label = { Text(dest.label, fontSize = 10.sp) },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = Gold, selectedTextColor = Gold,
                                indicatorColor = Color(0xFF393126),
                                unselectedIconColor = Muted, unselectedTextColor = Muted
                            )
                        )
                    }
                }
            }
        ) { padding ->
            Box(Modifier.padding(padding).fillMaxSize()) {
                when (current) {
                    Destination.Home -> HomeScreen(
                        onOpenPeople = { current = Destination.People },
                        onOpenLibrary = { current = Destination.Library },
                        onImport = { imagePicker.launch("*/*") }
                    )
                    Destination.People -> LandingScreen("PEOPLE", "Performers and personal collections",
                        listOf("Performer Profiles", "Portrait Galleries", "GIF Collections", "Video Collections", "Personal Notes"), Crimson)
                    Destination.Library -> LandingScreen("LIBRARY", "Your media, collected in one place",
                        listOf("Images", "GIFs", "Videos", "Downloads", "Favourites", "Playlists", "Recycle Bin"), Jade,
                        action = { imagePicker.launch("*/*") })
                    Destination.Search -> SearchScreen(query, { query = it })
                    Destination.More -> LandingScreen("MORE", "Explore the KAI experience",
                        listOf("COMIEX", "Games", "Video Player", "Settings & Control", "Storage Management"), Amethyst)
                }
            }
        }
    }
}

@Composable
private fun HomeScreen(onOpenPeople: () -> Unit, onOpenLibrary: () -> Unit, onImport: () -> Unit) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 24.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        item {
            Column {
                Text("WELCOME TO YOUR", color = Muted, fontSize = 11.sp, letterSpacing = 2.sp)
                Text("Imperial World", color = Color.White, fontSize = 29.sp, fontWeight = FontWeight.Bold)
            }
        }
        item {
            Box(
                Modifier.fillMaxWidth().height(184.dp)
                    .background(
                        brush = androidx.compose.ui.graphics.Brush.linearGradient(
                            listOf(Color(0xFF3A2024), Color(0xFF17171D), Color(0xFF4A3824))
                        ),
                        shape = RoundedCornerShape(20.dp)
                    ).padding(20.dp),
                contentAlignment = Alignment.BottomStart
            ) {
                Column {
                    Text("THE WAY OF THE SAMURAI", color = Gold, fontSize = 10.sp, letterSpacing = 2.sp)
                    Text("A world of stories.", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                    Text("Your collection. Your universe.", color = Muted, fontSize = 13.sp)
                }
            }
        }
        item { SectionTitle("QUICK ACCESS", "Your most-used destinations") }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                QuickCard("People", Crimson, Modifier.weight(1f), onOpenPeople)
                QuickCard("Library", Jade, Modifier.weight(1f), onOpenLibrary)
                QuickCard("Import", Gold, Modifier.weight(1f), onImport)
            }
        }
        item { SectionTitle("RECENTLY ADDED", "New additions will appear here") }
        item { EmptyPanel("Your latest images, GIFs, videos and comics will appear here.") }
        item { SectionTitle("RECENTLY VIEWED", "Continue where you left off") }
        item { EmptyPanel("Recently opened performers and media will be shown here.") }
        item { SectionTitle("FEATURED CONTENT", "Discover your collection") }
        item { EmptyPanel("Featured collections and stories will appear here.") }
    }
}

@Composable
private fun QuickCard(label: String, accent: Color, modifier: Modifier, onClick: () -> Unit) {
    Column(
        modifier.background(Panel, RoundedCornerShape(16.dp)).clickable(onClick = onClick).padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Box(Modifier.size(28.dp).background(accent.copy(alpha = .18f), RoundedCornerShape(9.dp)))
        Text(label, color = Color.White, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
    }
}

@Composable
private fun SectionTitle(title: String, subtitle: String) {
    Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
        Text(title, color = Gold, fontWeight = FontWeight.Bold, fontSize = 12.sp, letterSpacing = 1.5.sp)
        Text(subtitle, color = Muted, fontSize = 11.sp)
    }
}

@Composable
private fun EmptyPanel(message: String) {
    Box(
        Modifier.fillMaxWidth().background(Panel, RoundedCornerShape(16.dp)).padding(18.dp),
        contentAlignment = Alignment.CenterStart
    ) { Text(message, color = Muted, fontSize = 13.sp) }
}

@Composable
private fun LandingScreen(
    title: String, subtitle: String, rows: List<String>, accent: Color, action: (() -> Unit)? = null
) {
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(18.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text(title, color = accent, fontSize = 12.sp, letterSpacing = 2.sp, fontWeight = FontWeight.Bold)
            Text(subtitle, color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
        }
        items(rows) { label ->
            Row(
                Modifier.fillMaxWidth().background(Panel, RoundedCornerShape(14.dp))
                    .clickable { action?.invoke() }.padding(18.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(Modifier.size(9.dp).background(accent, RoundedCornerShape(50)))
                Spacer(Modifier.width(14.dp))
                Text(label, color = Color.White, modifier = Modifier.weight(1f))
                Icon(Icons.Default.ChevronRight, contentDescription = null, tint = Gold)
            }
        }
    }
}

@Composable
private fun SearchScreen(query: String, onQuery: (String) -> Unit) {
    Column(Modifier.fillMaxSize().padding(18.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
        Text("GLOBAL SEARCH", color = Gold, fontSize = 12.sp, letterSpacing = 2.sp)
        OutlinedTextField(
            value = query, onValueChange = onQuery, modifier = Modifier.fillMaxWidth(),
            placeholder = { Text("Search across KAI") },
            leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
            singleLine = true
        )
        Text("Search performers, characters, comics and media.", color = Muted, fontSize = 13.sp)
    }
}
